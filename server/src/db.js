import fs from 'node:fs'
import path from 'node:path'
import Database from 'better-sqlite3'

const projectRoot = path.resolve(process.cwd())
const dbFile = path.join(projectRoot, 'server', 'data', 'lms.db')
const schemaPath = path.join(projectRoot, 'server', 'db', 'schema.sql')
const seedPath = path.join(projectRoot, 'server', 'db', 'seed.sql')

fs.mkdirSync(path.dirname(dbFile), { recursive: true })

const db = new Database(dbFile)
db.pragma('foreign_keys = ON')

const schemaSQL = fs.readFileSync(schemaPath, 'utf8')
db.exec(schemaSQL)

const courseCount = db.prepare('SELECT COUNT(*) AS count FROM courses').get().count
if (courseCount === 0) {
  const seedSQL = fs.readFileSync(seedPath, 'utf8')
  db.exec(seedSQL)
}

export default db
