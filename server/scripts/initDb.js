import dotenv from 'dotenv'
import { query, pool } from '../src/config/db.js'

dotenv.config()

const createUsersTableSql = `
  CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(190) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
`

const run = async () => {
  try {
    await query(createUsersTableSql)
    console.log('Database initialized: users table is ready.')
  } catch (error) {
    console.error('Database initialization failed:', {
      message: error.message,
      code: error.code,
      errno: error.errno,
    })
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}

run()
