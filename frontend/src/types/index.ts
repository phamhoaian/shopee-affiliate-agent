export type Platform = 'facebook' | 'instagram' | 'tiktok'
export type Status = 'pending_review' | 'approved' | 'rejected' | 'published'

export interface Post {
  id: number
  product_name: string
  category: string | null
  platform: Platform
  status: Status
  caption: string | null
  hashtags: string | null
  hook: string | null
  script: string | null
  notes: string | null
  affiliate_link: string | null
  created_at: string
  updated_at: string
  approved_at: string | null
  published_at: string | null
}

export interface Stats {
  total: number
  pending_review: number
  approved: number
  published: number
  rejected: number
}
