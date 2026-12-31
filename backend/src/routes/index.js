import { Router } from 'express'
import { prisma } from '../config/prisma.js'
import projectRoutes from './projectRoutes.js'

const router = Router()

router.get('/health', async (req, res) => {
  await prisma.$queryRaw`SELECT 1`
  res.json({ database: 'Connected' })
})

router.use('/projects', projectRoutes)

export default router