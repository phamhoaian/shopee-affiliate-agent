import { DatabaseSync } from 'node:sqlite'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const db = new DatabaseSync(join(__dirname, '../posts.db'))

db.exec('PRAGMA journal_mode = WAL')

db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    product_name   TEXT    NOT NULL,
    category       TEXT,
    platform       TEXT    NOT NULL,
    status         TEXT    NOT NULL DEFAULT 'pending_review',
    caption        TEXT,
    hashtags       TEXT,
    hook           TEXT,
    script         TEXT,
    notes          TEXT,
    affiliate_link TEXT,
    created_at     TEXT    NOT NULL DEFAULT (datetime('now')),
    updated_at     TEXT    NOT NULL DEFAULT (datetime('now')),
    approved_at    TEXT,
    published_at   TEXT
  )
`)

// better-sqlite3-compatible transaction wrapper (node:sqlite has no built-in one)
db.transaction = (fn) => (...args) => {
  db.exec('BEGIN')
  try {
    const result = fn(...args)
    db.exec('COMMIT')
    return result
  } catch (err) {
    db.exec('ROLLBACK')
    throw err
  }
}

export default db
