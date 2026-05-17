import type { Stats, Status } from '../types'

interface Props {
  stats: Stats
  onFilter: (status: Status | '') => void
}

const cards: { key: keyof Stats; label: string; color: string; status: Status | '' }[] = [
  { key: 'pending_review', label: 'Chờ duyệt',   color: 'bg-amber-100 border-amber-300 text-amber-800',  status: 'pending_review' },
  { key: 'approved',       label: 'Đã duyệt',     color: 'bg-green-100 border-green-300 text-green-800',  status: 'approved' },
  { key: 'published',      label: 'Đã đăng',       color: 'bg-blue-100  border-blue-300  text-blue-800',   status: 'published' },
  { key: 'rejected',       label: 'Từ chối',       color: 'bg-red-100   border-red-300   text-red-800',    status: 'rejected' },
]

export default function StatsBar({ stats, onFilter }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {cards.map(({ key, label, color, status }) => (
        <button
          key={key}
          onClick={() => onFilter(status)}
          className={`${color} border rounded-xl p-4 text-left hover:opacity-80 transition-opacity`}
        >
          <div className="text-3xl font-bold">{stats[key] ?? 0}</div>
          <div className="text-sm font-medium mt-1">{label}</div>
        </button>
      ))}
    </div>
  )
}
