import express from 'express'
import session from 'express-session'
import connectPg from 'connect-pg-simple'
import apiRoutes from './routes/index.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

const app = express()
const PgStore = connectPg(session)

app.use(express.json())
app.use(session({
    name: 'sid',
    secret: process.env.SESSION_SECRET,
    store: new PgStore({ conString: process.env.DATABASE_URL }),
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 8 * 60 * 60 * 1000,
    },
}))

app.use((req, res, next) => {
    if (req.method === 'GET' || req.get('X-Requested-With') === 'taskade') return next()
        res.status(403).json({ message: 'Request blocked' })
})

app.use('/api', apiRoutes)

app.use(notFound)
app.use(errorHandler)

export default app