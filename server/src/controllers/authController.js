import bcrypt from 'bcryptjs'
import { createUser, findUserByEmail } from '../models/userModel.js'
import { getCookieOptions, signToken } from '../middleware/auth.js'

const REDIRECT_URL = 'https://kodflix-flax.vercel.app/'

export const register = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ success: false, message: 'All fields are required.' })
    }

    if (password !== confirmPassword) {
      return res
        .status(400)
        .json({ success: false, message: 'Password and confirm password must match.' })
    }

    const existingUser = await findUserByEmail(email)
    if (existingUser) {
      return res.status(409).json({ success: false, message: 'Email already registered.' })
    }

    const passwordHash = await bcrypt.hash(password, 12)
    await createUser({ name, email, passwordHash })

    return res.status(201).json({
      success: true,
      message: 'Registration successful',
    })
  } catch (error) {
    const detail = error?.message || error?.code || 'Unknown server error'
    return res.status(500).json({
      success: false,
      message: `Registration failed: ${detail}`,
    })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' })
    }

    const user = await findUserByEmail(email)
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' })
    }

    const isValidPassword = await bcrypt.compare(password, user.password_hash)
    if (!isValidPassword) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' })
    }

    const token = signToken({ userId: user.id, email: user.email })
    res.cookie('token', token, getCookieOptions())

    return res.json({
      success: true,
      message: 'Login successful',
      redirectUrl: REDIRECT_URL,
    })
  } catch (error) {
    const detail = error?.message || error?.code || 'Unknown server error'
    return res.status(500).json({
      success: false,
      message: `Login failed: ${detail}`,
    })
  }
}

export const logout = (_req, res) => {
  res.clearCookie('token', getCookieOptions())
  return res.json({ success: true, message: 'Logged out successfully' })
}
