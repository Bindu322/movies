import jwt from 'jsonwebtoken'

export const signToken = (payload) => {
  const secret = process.env.JWT_SECRET || 'dev_secret_change_me'
  const expiresIn = process.env.JWT_EXPIRES_IN || '1d'
  return jwt.sign(payload, secret, { expiresIn })
}

export const getCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 24 * 60 * 60 * 1000,
})
