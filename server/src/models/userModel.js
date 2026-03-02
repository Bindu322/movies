import { query } from '../config/db.js'

let usersTableReady = false

const ensureUsersTable = async () => {
  if (usersTableReady) {
    return
  }

  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(190) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `)

  usersTableReady = true
}

export const createUser = async ({ name, email, passwordHash }) => {
  await ensureUsersTable()
  const sql = `
    INSERT INTO users (name, email, password_hash)
    VALUES (?, ?, ?)
  `
  const result = await query(sql, [name, email, passwordHash])
  return { id: result.insertId, name, email }
}

export const findUserByEmail = async (email) => {
  await ensureUsersTable()
  const sql = `
    SELECT id, name, email, password_hash
    FROM users
    WHERE email = ?
    LIMIT 1
  `
  const rows = await query(sql, [email])
  return rows[0] || null
}
