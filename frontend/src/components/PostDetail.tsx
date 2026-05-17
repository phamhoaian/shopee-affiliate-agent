import type { Post } from '../types'
import { approvePost, rejectPost, publishPost } from '../api/posts'

interface Props {
  post: Post
  onClose: () => void
  onUpdate: (post: Post) => void
}

const PLATFORM_META: Record<string, { emoji: string }> = {
  facebook:  { emoji: '📘' },
  instagram: { emoji: '📸' },
  tiktok:    { emoji: '🎵' },
}

export default function PostDetail({ post, onClose, onUpdate }: Props) {
  const plt = PLATFORM_META[post.platform] ?? { emoji: '?' }

  const handle = (fn: (id: number) => Promise<Post>) => async () => {
    const updated = await fn(post.id)
    onUpdate(updated)
  }

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Modal header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="font-semibold text-lg">{post.product_name}</h2>
            <span className="text-sm text-gray-500">
              {plt.emoji} {post.platform} · {post.status}
            </span>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {post.hook && (
            <div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Hook</div>
              <p className="text-orange-600 italic">{post.hook}</p>
            </div>
          )}

          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Caption</div>
            <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">{post.caption ?? '—'}</pre>
          </div>

          {post.hashtags && (
            <div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Hashtags</div>
              <p className="text-blue-500 text-sm">{post.hashtags}</p>
            </div>
          )}

          {post.script && (
            <div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Script (TikTok)</div>
              <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans bg-gray-50 p-3 rounded-lg">{post.script}</pre>
            </div>
          )}

          {post.notes && (
            <div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Notes</div>
              <p className="text-sm text-gray-600">{post.notes}</p>
            </div>
          )}

          {post.affiliate_link && (
            <div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Affiliate Link</div>
              <a href={post.affiliate_link} target="_blank" rel="noreferrer"
                className="text-sm text-blue-600 hover:underline break-all">{post.affiliate_link}</a>
            </div>
          )}

          <div className="text-xs text-gray-400 pt-2 border-t border-gray-100">
            Tạo lúc: {new Date(post.created_at).toLocaleString('vi-VN')}
            {post.approved_at && <> · Duyệt: {new Date(post.approved_at).toLocaleString('vi-VN')}</>}
            {post.published_at && <> · Đăng: {new Date(post.published_at).toLocaleString('vi-VN')}</>}
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 border-t border-gray-100 flex gap-3">
          {post.status === 'pending_review' && (
            <>
              <button onClick={handle(approvePost)}
                className="px-4 py-2 rounded-lg bg-green-500 text-white text-sm font-medium hover:bg-green-600">
                Duyệt
              </button>
              <button onClick={handle(rejectPost)}
                className="px-4 py-2 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600">
                Từ chối
              </button>
            </>
          )}
          {post.status === 'approved' && (
            <button onClick={handle(publishPost)}
              className="px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600">
              Đăng bài
            </button>
          )}
          <button onClick={onClose}
            className="ml-auto px-4 py-2 rounded-lg border border-gray-300 text-sm text-gray-600 hover:bg-gray-50">
            Đóng
          </button>
        </div>
      </div>
    </div>
  )
}
