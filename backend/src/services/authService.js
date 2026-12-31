import bcrypt from 'bcrypt'
import { createHash, randomInt } from 'node:crypto'
import { prisma } from '../config/prisma.js'
import { AppError } from '../utils/AppError.js'

const sha = (text) => createHash('sha256').update(text).digest('hex')
const dummyHash = bcrypt.hashSync('not-a-real-password', 12)

export async function login(email, password) {
  const user = await prisma.employee.findUnique({ where: { email } })
  const ok = await bcrypt.compare(password, user?.passwordHash ?? dummyHash)
  if (!user || !ok) throw new AppError(401, 'Email or password is incorrect.')
  return user.id
}

export const getEmployee = (id) =>
  prisma.employee.findUnique({ where: { id }, select: { id: true, name: true, email: true, jobTitle: true } })

export async function sendReset(email) {
  const user = await prisma.employee.findUnique({ where: { email } })
  if (!user) return
  const code = String(randomInt(0, 1000000)).padStart(6, '0')
  await prisma.employee.update({
    where: { id: user.id },
    data: { resetCodeHash: sha(code), resetExpires: new Date(Date.now() + 15 * 60000), resetAttempts: 0 },
  })
  // Development only: replace with real email before deployment
  console.log(`Reset code: ${code}\nLink: http://localhost:5173/verify-code?email=${encodeURIComponent(email)}`)
}

export async function verifyCode(email, code) {
  const user = await prisma.employee.findUnique({ where: { email } })
  const invalid = new AppError(400, 'The code is incorrect or has expired.')
  if (!user?.resetCodeHash || user.resetExpires < new Date() || user.resetAttempts >= 5) throw invalid
  if (user.resetCodeHash !== sha(code)) {
    await prisma.employee.update({ where: { id: user.id }, data: { resetAttempts: { increment: 1 } } })
    throw invalid
  }
  return user.id
}

export async function resetPassword(id, password) {
  const user = id && (await prisma.employee.findUnique({ where: { id } }))
  if (!user?.resetCodeHash || user.resetExpires < new Date()) {
    throw new AppError(400, 'Your reset has expired. Please start again.')
  }
  await prisma.employee.update({
    where: { id },
    data: { passwordHash: await bcrypt.hash(password, 12), resetCodeHash: null, resetExpires: null },
  })
  await prisma.session.deleteMany({ where: { sess: { path: ['employeeId'], equals: id } } })
}