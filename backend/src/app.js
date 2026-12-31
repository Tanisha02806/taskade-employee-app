import express from 'express'
import apiRoutes from './routes/index.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

const app = express()
app.use(express.json())

app.use('/api', apiRoutes)

app.use(notFound)
app.use(errorHandler)

export default app