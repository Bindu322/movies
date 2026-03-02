import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import authRoutes from './routes/authRoutes.js'

dotenv.config()

const app = express()
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173'
const allowedOrigins = [frontendUrl, 'http://localhost:5173', 'http://127.0.0.1:5173']

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true)

      if (allowedOrigins.includes(origin)) {
        return callback(null, true)
      }

      if (/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) {
        return callback(null, true)
      }

      return callback(new Error('CORS blocked for this origin'))
    },
    credentials: true,
  }),
)

app.use(express.json())
app.use(cookieParser())

app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'Auth server is running.' })
})

app.use('/api/auth', authRoutes)

app.use((err, _req, res, _next) => {
  const message = err?.message || 'Internal server error'
  const status = err?.status || 500
  return res.status(status).json({ success: false, message })
})

export default app
