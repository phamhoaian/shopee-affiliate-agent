import { useState, useEffect, useCallback } from 'react'
import type { Post, Stats, Status, Platform } from './types'
import { getPosts, getStats } from './api/posts'
import StatsBar from './components/StatsBar'
import FilterBar from './components/FilterBar'
import PostCard from './components/PostCard'
import PostDetail from './components/PostDetail'

export default function App() {
  const [posts, setPosts]           = useState<Post[]>([])
  const [stats, setStats]           = useState<Stats>({ total: 0, pending_review: 0, approved: 0, published: 0, rejected: 0 })
  const [status, setStatus]         = useState<Status | ''>('')
  const [platform, setPlatform]     = useState<Platform | ''>('')
  const [selected, setSelected]     = useState<Post | null>(null)
  const [loading, setLoading]       = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    const [p, s] = await Promise.all([
      getPosts({ status: status || undefined, platform: platform || undefined }),
      getStats(),
    ])
    setPosts(p)
    setStats(s)
    setLoading(false)
  }, [status, platform])

  useEffect(() => { refresh() }, [refresh])

  const handleUpdate = (updated: Post) => {
    setPosts(prev => prev.map(p => p.id === updated.id ? updated : p))
    if (selected?.id === updated.id) setSelected(updated)
    getStats().then(setStats)
  }

  const handleDelete = (id: number) => {
    setPosts(prev => prev.filter(p => p.id !== id))
    if (selected?.id === id) setSelected(null)
    getStats().then(setStats)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3">
        <span className="text-2xl">🛒</span>
        <div>
          <h1 className="font-bold text-gray-900 leading-tight">Shopee Affiliate</h1>
          <p className="text-xs text-gray-400">Content Dashboard</p>
        </div>
        <button
          onClick={refresh}
          className="ml-auto text-sm text-gray-500 hover:text-gray-800 border border-gray-200 px-3 py-1.5 rounded-lg"
        >
          ↻ Làm mới
        </button>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <StatsBar stats={stats} onFilter={(s) => { setStatus(s); setPlatform('') }} />
        <FilterBar
          activeStatus={status}
          activePlatform={platform}
          onStatusChange={setStatus}
          onPlatformChange={setPlatform}
        />

        {loading ? (
          <div className="text-center py-24 text-gray-400">Đang tải...</div>
        ) : posts.length === 0 ? (
          <div className="text-center py-24 text-gray-400">Không có bài viết nào.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {posts.map(post => (
              <PostCard
                key={post.id}
                post={post}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
                onView={setSelected}
              />
            ))}
          </div>
        )}
      </main>

      {selected && (
        <PostDetail
          post={selected}
          onClose={() => setSelected(null)}
          onUpdate={handleUpdate}
        />
      )}
    </div>
  )
}
