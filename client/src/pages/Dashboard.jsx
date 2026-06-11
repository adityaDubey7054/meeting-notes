import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  CheckSquare,
  FileText,
  Loader2,
  MessagesSquare,
  Plus,
  Sparkles,
} from 'lucide-react'
import api from '../api/axios'
import Layout from '../components/Layout'
import MeetingCard from '../components/MeetingCard'
import { useAuth } from '../context/AuthContext'

function isThisMonth(date) {
  const value = new Date(date)
  const now = new Date()

  return value.getMonth() === now.getMonth() && value.getFullYear() === now.getFullYear()
}

function Dashboard() {
  const { user } = useAuth()
  const [meetings, setMeetings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        setLoading(true)
        const { data } = await api.get('/api/meetings')
        setMeetings(data.meetings || [])
        setError('')
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load meetings')
      } finally {
        setLoading(false)
      }
    }

    fetchMeetings()
  }, [])

  const stats = useMemo(() => {
    const actionItems = meetings.reduce(
      (total, meeting) => total + (meeting.actionItems?.length || 0),
      0,
    )

    return [
      {
        label: 'Total Meetings',
        value: meetings.length,
        icon: MessagesSquare,
      },
      {
        label: 'This Month',
        value: meetings.filter((meeting) => isThisMonth(meeting.createdAt)).length,
        icon: FileText,
      },
      {
        label: 'Action Items',
        value: actionItems,
        icon: CheckSquare,
      },
    ]
  }, [meetings])

  const recentMeetings = meetings.slice(0, 5)

  return (
    <Layout>
      <div className="mx-auto max-w-6xl">
        <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-zinc-500">Dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950">
              Hello, {user?.name || 'there'}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600">
              Review your meeting summaries, decisions, and follow-ups from one quiet workspace.
            </p>
          </div>

          <Link
            className="inline-flex items-center justify-center gap-2 rounded-md bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
            to="/meetings/new"
          >
            <Plus className="h-4 w-4" />
            New meeting
          </Link>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <div key={stat.label} className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-zinc-500">{stat.label}</p>
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-zinc-100 text-zinc-700">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950">
                  {stat.value}
                </p>
              </div>
            )
          })}
        </section>

        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-zinc-950">Recent meetings</h2>
              <p className="mt-1 text-sm text-zinc-500">Your latest analyzed transcripts.</p>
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

          {!loading && !error && recentMeetings.length > 0 && (
            <div className="space-y-3">
              {recentMeetings.map((meeting) => (
                <MeetingCard
                  key={meeting._id}
                  id={meeting._id}
                  title={meeting.title}
                  summary={meeting.summary}
                  createdAt={meeting.createdAt}
                  tags={meeting.tags}
                />
              ))}
            </div>
          )}

          {!loading && !error && recentMeetings.length === 0 && (
            <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-zinc-950 text-white">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-zinc-950">
                No meetings analyzed yet
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-600">
                Paste a transcript and MeetAI will turn it into a summary, action items,
                decisions, and a follow-up email.
              </p>
              <Link
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-md bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
                to="/meetings/new"
              >
                <Plus className="h-4 w-4" />
                Analyze your first meeting
              </Link>
            </div>
          )}
        </section>
      </div>
    </Layout>
  )
}

export default Dashboard
