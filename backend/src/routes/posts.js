import { Router } from 'express'
import db from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  const { status, platform } = req.query
  const conditions = []
  const params = []

  if (status)   { conditions.push('status = ?');   params.push(status) }
  if (platform) { conditions.push('platform = ?'); params.push(platform) }

  const where = conditions.length ? ` WHERE ${conditions.join(' AND ')}` : ''
  const rows = db.prepare(`SELECT * FROM posts${where} ORDER BY created_at DESC`).all(...params)
  res.json(rows)
})

router.get('/stats', (_req, res) => {
  const row = db.prepare(`
    SELECT
      COUNT(*)                        AS total,
      SUM(status = 'pending_review')  AS pending_review,
      SUM(status = 'approved')        AS approved,
      SUM(status = 'published')       AS published,
      SUM(status = 'rejected')        AS rejected
    FROM posts
  `).get()
  res.json(row)
})

router.get('/:id', (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id)
  if (!post) return res.status(404).json({ error: 'Not found' })
  res.json(post)
})

router.post('/', (req, res) => {
  const { product_name, category, platform, caption, hashtags, hook, script, notes, affiliate_link } = req.body
  if (!product_name || !platform) {
    return res.status(400).json({ error: 'product_name and platform are required' })
  }
  const result = db.prepare(`
    INSERT INTO posts (product_name, category, platform, caption, hashtags, hook, script, notes, affiliate_link)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(product_name, category ?? null, platform, caption ?? null, hashtags ?? null,
         hook ?? null, script ?? null, notes ?? null, affiliate_link ?? null)
  res.status(201).json(db.prepare('SELECT * FROM posts WHERE id = ?').get(result.lastInsertRowid))
})

router.patch('/:id/approve', (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id)
  if (!post) return res.status(404).json({ error: 'Not found' })
  const now = new Date().toISOString()
  db.prepare('UPDATE posts SET status = ?, approved_at = ?, updated_at = ? WHERE id = ?')
    .run('approved', now, now, req.params.id)
  res.json(db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id))
})

router.patch('/:id/reject', (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id)
  if (!post) return res.status(404).json({ error: 'Not found' })
  const now = new Date().toISOString()
  db.prepare('UPDATE posts SET status = ?, updated_at = ? WHERE id = ?')
    .run('rejected', now, req.params.id)
  res.json(db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id))
})

router.patch('/:id/publish', (req, res) => {
  const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id)
  if (!post) return res.status(404).json({ error: 'Not found' })
  if (post.status !== 'approved') {
    return res.status(400).json({ error: 'Post must be approved before publishing' })
  }
  const now = new Date().toISOString()
  db.prepare('UPDATE posts SET status = ?, published_at = ?, updated_at = ? WHERE id = ?')
    .run('published', now, now, req.params.id)
  res.json(db.prepare('SELECT * FROM posts WHERE id = ?').get(req.params.id))
})

router.delete('/:id', (req, res) => {
  const result = db.prepare('DELETE FROM posts WHERE id = ?').run(req.params.id)
  if (!result.changes) return res.status(404).json({ error: 'Not found' })
  res.status(204).end()
})

export default router
