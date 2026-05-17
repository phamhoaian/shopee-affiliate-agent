import type { Post, Stats } from '../types'

const BASE = 'http://localhost:3001/api/posts'

export async function getPosts(params?: { status?: string; platform?: string }): Promise<Post[]> {
  const qs = new URLSearchParams(
    Object.fromEntries(Object.entries(params ?? {}).filter(([, v]) => v))
  ).toString()
  const res = await fetch(`${BASE}${qs ? `?${qs}` : ''}`)
  if (!res.ok) throw new Error('Failed to fetch posts')
  return res.json()
}

export async function getStats(): Promise<Stats> {
  const res = await fetch(`${BASE}/stats`)
  if (!res.ok) throw new Error('Failed to fetch stats')
  return res.json()
}

export async function createPost(data: Partial<Post>): Promise<Post> {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Failed to create post')
  return res.json()
}

export const approvePost  = (id: number): Promise<Post> =>
  fetch(`${BASE}/${id}/approve`, { method: 'PATCH' }).then(r => r.json())

export const rejectPost   = (id: number): Promise<Post> =>
  fetch(`${BASE}/${id}/reject`,  { method: 'PATCH' }).then(r => r.json())

export const publishPost  = (id: number): Promise<Post> =>
  fetch(`${BASE}/${id}/publish`, { method: 'PATCH' }).then(r => r.json())

export const deletePost   = (id: number): Promise<void> =>
  fetch(`${BASE}/${id}`, { method: 'DELETE' }).then(() => undefined)
