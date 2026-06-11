import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { FileSearch, Loader2, Search } from 'lucide-react'
import api from '../api/axios'
import Layout from '../components/Layout'
import MeetingCard from '../components/MeetingCard'

function History() {
  const [meetings, setMeetings] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const { data } = await api.get('/api/meetings')
        setMeetings(data.meetings || [])
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load meeting history')
      } finally {
        setLoading(false)
      }
    }

    fetchMeetings()
  }, [])

  const filteredMeetings = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    if (!normalizedQuery) return meetings

    return meetings.filter((meeting) =>
      (meeting.title || '').toLowerCase().includes(normalizedQuery),
    )
  }, [meetings, query])

  const deleteMeeting = async (id) => {
    const confirmed = window.confirm('Delete this meeting permanently?')

    if (!confirmed) return

    try {
      await api.delete(`/api/meetings/${id}`)
      setMeetings((current) => current.filter((meeting) => meeting._id !== id))
      toast.success('Meeting deleted')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete meeting')
    }
  }

  return (
    <Layout>
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-zinc-500">History</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950">
              Meeting history
            </h1>
            <p className="mt-2 text-sm text-zinc-600">
              Search, open, and manage every analyzed meeting.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              className="w-full rounded-md border border-zinc-300 bg-white py-2.5 pl-9 pr-3 text-sm text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by title..."
            />
          </div>
        </div>

        {loading && (
          <div className="flex items-center justify-center rounded-lg border border-zinc-200 bg-white p-10">
            <Loader2 className="h-6 w-6 animate-spin text-zinc-500" />
          </div>
        )}

        {!loading && error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-sm text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && filteredMeetings.length > 0 && (
          <div className="grid gap-4 lg:grid-cols-2">
            {filteredMeetings.map((meeting) => (
              <MeetingCard
                key={meeting._id}
                id={meeting._id}
                title={meeting.title}
                summary={meeting.summary}
                createdAt={meeting.createdAt}
                tags={meeting.tags}
                onDelete={deleteMeeting}
              />
            ))}
          </div>
        )}

        {!loading && !error && filteredMeetings.length === 0 && (
          <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-zinc-950 text-white">
              <FileSearch className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-zinc-950">
              {meetings.length === 0 ? 'No meetings yet' : 'No matching meetings'}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
              {meetings.length === 0
                ? 'Analyze your first transcript and it will appear here.'
                : 'Try searching with a different meeting title.'}
            </p>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default History
