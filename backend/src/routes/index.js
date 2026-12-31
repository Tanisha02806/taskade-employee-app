import { Router } from 'express'
import { prisma } from '../config/prisma.js'
import projectRoutes from './projectRoutes.js'
import authRoutes from './authRoutes.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

router.get('/health', async (req, res) => {
  await prisma.$queryRaw`SELECT 1`
  res.json({ database: 'Connected' })
})

router.use('/auth', authRoutes)
router.use('/projects', requireAuth, projectRoutes)

export default router