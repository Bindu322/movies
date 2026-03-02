import dotenv from 'dotenv'
import mysql from 'mysql2/promise'

dotenv.config()

const buildPoolOptions = () => {
  const useSsl = String(process.env.DB_SSL || 'true').toLowerCase() !== 'false'
  const rejectUnauthorized =
    String(process.env.DB_SSL_REJECT_UNAUTHORIZED || 'false').toLowerCase() === 'true'

  const databaseUrl = process.env.DATABASE_URL

  if (databaseUrl) {
    const parsed = new URL(databaseUrl)
    return {
      host: parsed.hostname,
      port: Number(parsed.port || 3306),
      user: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password),
      database: parsed.pathname.replace(/^\//, ''),
      ssl: useSsl ? { rejectUnauthorized } : undefined,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    }
  }

  return {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || '',
    ssl: useSsl ? { rejectUnauthorized } : undefined,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  }
}

export const pool = mysql.createPool(buildPoolOptions())

export const query = async (sql, params = []) => {
  try {
    const [rows] = await pool.execute(sql, params)
    return rows
  } catch (error) {
    const wrapped = new Error(
      error?.message || `Database query failed (${error?.code || 'UNKNOWN'})`,
    )
    wrapped.code = error?.code || 'DB_QUERY_ERROR'
    throw wrapped
  }
}
