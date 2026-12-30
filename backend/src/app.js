import express from 'express'
import { prisma } from './config/prisma.js'

const app = express()
app.use(express.json())

app.get('/api/health', async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`
        res.json({ database: 'Connected' })
    } catch (error) {
        console.error(error)
        res.status(500).jsson({ database: 'Not connected' })
    }
})

export default app