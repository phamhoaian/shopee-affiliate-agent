import type { Platform, Status } from '../types'

interface Props {
  activeStatus: Status | ''
  activePlatform: Platform | ''
  onStatusChange: (s: Status | '') => void
  onPlatformChange: (p: Platform | '') => void
}

const STATUSES: { value: Status | ''; label: string }[] = [
  { value: '',               label: 'Tất cả' },
  { value: 'pending_review', label: 'Chờ duyệt' },
  { value: 'approved',       label: 'Đã duyệt' },
  { value: 'published',      label: 'Đã đăng' },
  { value: 'rejected',       label: 'Từ chối' },
]

const PLATFORMS: { value: Platform | ''; label: string; emoji: string }[] = [
  { value: '',          label: 'Tất cả',    emoji: '🌐' },
  { value: 'facebook',  label: 'Facebook',  emoji: '📘' },
  { value: 'instagram', label: 'Instagram', emoji: '📸' },
  { value: 'tiktok',    label: 'TikTok',    emoji: '🎵' },
]

export default function FilterBar({ activeStatus, activePlatform, onStatusChange, onPlatformChange }: Props) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="flex gap-1 bg-white border border-gray-200 rounded-lg p-1">
        {STATUSES.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onStatusChange(value)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              activeStatus === value
                ? 'bg-orange-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex gap-1 bg-white border border-gray-200 rounded-lg p-1">
        {PLATFORMS.map(({ value, label, emoji }) => (
          <button
            key={value}
            onClick={() => onPlatformChange(value)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              activePlatform === value
                ? 'bg-orange-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {emoji} {label}
          </button>
        ))}
      </div>
    </div>
  )
}
