import type { Post } from '../types'
import { approvePost, rejectPost, publishPost, deletePost } from '../api/posts'

interface Props {
  post: Post
  onUpdate: (post: Post) => void
  onDelete: (id: number) => void
  onView: (post: Post) => void
}

const PLATFORM_META: Record<string, { emoji: string; color: string }> = {
  facebook:  { emoji: '📘', color: 'bg-blue-100 text-blue-700' },
  instagram: { emoji: '📸', color: 'bg-pink-100 text-pink-700' },
  tiktok:    { emoji: '🎵', color: 'bg-gray-900 text-white' },
}

const STATUS_META: Record<string, { label: string; color: string }> = {
  pending_review: { label: 'Chờ duyệt', color: 'bg-amber-100 text-amber-700' },
  approved:       { label: 'Đã duyệt',  color: 'bg-green-100 text-green-700' },
  published:      { label: 'Đã đăng',   color: 'bg-blue-100  text-blue-700' },
  rejected:       { label: 'Từ chối',   color: 'bg-red-100   text-red-700' },
}

export default function PostCard({ post, onUpdate, onDelete, onView }: Props) {
  const plt = PLATFORM_META[post.platform] ?? { emoji: '?', color: 'bg-gray-100 text-gray-700' }
  const st  = STATUS_META[post.status]     ?? { label: post.status, color: 'bg-gray-100 text-gray-700' }

  const handle = (fn: (id: number) => Promise<Post>) => async () => {
    const updated = await fn(post.id)
    onUpdate(updated)
  }

  const handleDelete = async () => {
    if (!confirm('Xoá bài này?')) return
    await deletePost(post.id)
    onDelete(post.id)
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <span className={`${plt.color} text-xs font-semibold px-2 py-1 rounded-full`}>
          {plt.emoji} {post.platform}
        </span>
        <span className={`${st.color} text-xs font-semibold px-2 py-1 rounded-full`}>
          {st.label}
        </span>
      </div>

      {/* Body */}
      <div className="p-4 flex-1 space-y-2">
        <div className="font-semibold text-gray-900">{post.product_name}</div>
        {post.category && <div className="text-xs text-gray-400">{post.category}</div>}

        {post.hook && (
          <div className="text-sm text-orange-600 italic line-clamp-1">"{post.hook}"</div>
        )}

        <p className="text-sm text-gray-600 line-clamp-3">{post.caption ?? '—'}</p>

        {post.hashtags && (
          <p className="text-xs text-blue-500 line-clamp-1">{post.hashtags}</p>
        )}

        <div className="text-xs text-gray-400 pt-1">
          {new Date(post.created_at).toLocaleDateString('vi-VN')}
        </div>
      </div>

      {/* Actions */}
      <div className="p-4 border-t border-gray-100 flex gap-2 flex-wrap">
        <button
          onClick={() => onView(post)}
          className="text-xs px-3 py-1.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50"
        >
          Xem
        </button>

        {post.status === 'pending_review' && (
          <>
            <button
              onClick={handle(approvePost)}
              className="text-xs px-3 py-1.5 rounded-lg bg-green-500 text-white hover:bg-green-600"
            >
              Duyệt
            </button>
            <button
              onClick={handle(rejectPost)}
              className="text-xs px-3 py-1.5 rounded-lg bg-red-500 text-white hover:bg-red-600"
            >
              Từ chối
            </button>
          </>
        )}

        {post.status === 'approved' && (
          <button
            onClick={handle(publishPost)}
            className="text-xs px-3 py-1.5 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
          >
            Đăng
          </button>
        )}

        <button
          onClick={handleDelete}
          className="text-xs px-3 py-1.5 rounded-lg border border-red-200 text-red-400 hover:bg-red-50 ml-auto"
        >
          Xoá
        </button>
      </div>
    </div>
  )
}
