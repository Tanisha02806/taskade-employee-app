import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { z } from 'zod'
import * as auth from '../services/authService.js'
import { requireAuth } from '../middleware/auth.js'
import { AppError } from '../utils/AppError.js'

const router = Router()
const limit = rateLimit({ windowMs: 15 * 60000, limit: 20, message: { message: 'Too many attempts. Try again later.'} })
const email = z.email()
const password = z.string().max(72).regex(/^(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/)

function parse(shape, body) {
    const result = z.object(shape).safeParse(body)
    if (!result.success) throw new AppError(400, 'Please check the details you entered.')
    return result.data
}

const newSession = (req) =>
    new Promise((resolve, reject) => req.session.regenerate((e) => (e ? reject(e) : resolve())))

router.post('/login', limit, async (req, res) => {
    const data = parse({ email, password: z.string().min(1).max(72) }, req.body)
    const id = await auth.login(data.email, data.password)
    await newSession(req)
    req.session.employeeId = id
    res.json({ ok: true })
})

router.get('/me', requireAuth, async (req, res) => {
    res.json(await auth.getEmployee(req.session.employeeId))
})

router.post('/logout', (req, res, next) => {
    req.session.destroy((error) => {
        if (error) return next(error)
            res.clearCookie('sid').json({ ok: true })
    })
})

router.post('/forgot-password', limit, async (req, res) => {
  await auth.sendReset(parse({ email }, req.body).email)
  res.json({ ok: true })
})

router.post('/verify-code', limit, async (req, res) => {
  const data = parse({ email, code: z.string().length(6) }, req.body)
  const id = await auth.verifyCode(data.email, data.code)
  await newSession(req)
  req.session.resetId = id
  res.json({ ok: true })
})

router.post('/reset-password', async (req, res) => {
  const data = parse({ password }, req.body)
  await auth.resetPassword(req.session.resetId, data.password)
  delete req.session.resetId
  res.json({ ok: true })
})

export default router