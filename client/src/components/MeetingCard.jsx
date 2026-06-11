import { Link } from 'react-router'
import { ArrowRight, CalendarDays, Trash2 } from 'lucide-react'

const tagStyles = [
  'bg-blue-50 text-blue-700 ring-blue-100',
  'bg-emerald-50 text-emerald-700 ring-emerald-100',
  'bg-amber-50 text-amber-700 ring-amber-100',
  'bg-rose-50 text-rose-700 ring-rose-100',
]

function formatDate(date) {
  if (!date) return 'No date'

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date))
}

function firstLine(text) {
  if (!text) return 'No summary available yet.'

  return text.split('\n').find((line) => line.trim()) || text
}

function MeetingCard({ title, summary, createdAt, tags = [], id, onDelete }) {
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
            <CalendarDays className="h-3.5 w-3.5" />
            {formatDate(createdAt)}
          </div>
          <h3 className="mt-2 truncate text-base font-semibold text-zinc-950">
            {title || 'Untitled meeting'}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-600">{firstLine(summary)}</p>
        </div>

        <div className="flex shrink-0 gap-2">
          {onDelete && (
            <button
              className="inline-flex items-center justify-center rounded-md border border-red-200 bg-white p-2 text-red-600 hover:bg-red-50"
              type="button"
              onClick={() => onDelete(id)}
              aria-label="Delete meeting"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
          <Link
            className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
            to={`/meetings/${id}`}
          >
            View
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.slice(0, 4).map((tag, index) => (
            <span
              key={`${tag}-${index}`}
              className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${
                tagStyles[index % tagStyles.length]
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  )
}

export default MeetingCard
