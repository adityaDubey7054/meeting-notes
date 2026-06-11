import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import toast from 'react-hot-toast'
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clipboard,
  ClipboardCheck,
  FileText,
  Loader2,
  Mail,
  Trash2,
} from 'lucide-react'
import api from '../api/axios'
import Layout from '../components/Layout'

function formatDate(date) {
  if (!date) return 'No date'

  return new Intl.DateTimeFormat('en', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(date))
}

function SectionHeader({ icon: Icon, title, onCopy }) {
  return (
    <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-zinc-700" />
        <h2 className="text-lg font-semibold text-zinc-950">{title}</h2>
      </div>
      <button
        className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
        type="button"
        onClick={onCopy}
      >
        <Clipboard className="h-4 w-4" />
        Copy
      </button>
    </div>
  )
}

function MeetingDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [meeting, setMeeting] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showTranscript, setShowTranscript] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const fetchMeeting = async () => {
      try {
        const { data } = await api.get(`/api/meetings/${id}`)
        setMeeting(data.meeting)
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load meeting')
      } finally {
        setLoading(false)
      }
    }

    fetchMeeting()
  }, [id])

  const copyText = async (label, text) => {
    try {
      await navigator.clipboard.writeText(text || '')
      toast.success(`${label} copied`)
    } catch (err) {
      toast.error('Could not copy text')
    }
  }

  const deleteMeeting = async () => {
    const confirmed = window.confirm('Delete this meeting permanently?')

    if (!confirmed) return

    try {
      setDeleting(true)
      await api.delete(`/api/meetings/${id}`)
      toast.success('Meeting deleted')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete meeting')
      setDeleting(false)
    }
  }

  const actionItemsText =
    meeting?.actionItems
      ?.map(
        (item) =>
          `- ${item.task} | Owner: ${item.owner || 'Unassigned'} | Deadline: ${
            item.deadline || 'No deadline'
          }`,
      )
      .join('\n') || ''

  const decisionsText = meeting?.decisions?.map((decision, index) => `${index + 1}. ${decision}`).join('\n') || ''

  return (
    <Layout>
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <Link
              className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-950"
              to="/dashboard"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to dashboard
            </Link>
            {meeting && (
              <>
                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950">
                  {meeting.title}
                </h1>
                <p className="mt-2 flex items-center gap-2 text-sm text-zinc-500">
                  <CalendarDays className="h-4 w-4" />
                  {formatDate(meeting.createdAt)}
                </p>
              </>
            )}
          </div>

          {meeting && (
            <button
              className="inline-flex items-center justify-center gap-2 rounded-md border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-70"
              type="button"
              onClick={deleteMeeting}
              disabled={deleting}
            >
              {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
              Delete
            </button>
          )}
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

        {!loading && meeting && (
          <div className="space-y-5">
            <section className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
              <SectionHeader
                icon={FileText}
                title="Summary"
                onCopy={() => copyText('Summary', `${meeting.title}\n\n${meeting.summary}`)}
              />
              <p className="text-sm leading-7 text-zinc-700">{meeting.summary}</p>
            </section>

            <div className="grid gap-5 lg:grid-cols-2">
              <section className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
                <SectionHeader
                  icon={CheckCircle2}
                  title="Action Items"
                  onCopy={() => copyText('Action items', actionItemsText)}
                />
                {meeting.actionItems?.length > 0 ? (
                  <div className="space-y-3">
                    {meeting.actionItems.map((item, index) => (
                      <div key={`${item.task}-${index}`} className="rounded-md border border-zinc-200 p-4">
                        <p className="text-sm font-medium text-zinc-950">{item.task}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700">
                            Owner: {item.owner || 'Unassigned'}
                          </span>
                          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 ring-1 ring-amber-100">
                            {item.deadline || 'No deadline'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-zinc-500">No action items found.</p>
                )}
              </section>

              <section className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
                <SectionHeader
                  icon={ClipboardCheck}
                  title="Decisions"
                  onCopy={() => copyText('Decisions', decisionsText)}
                />
                {meeting.decisions?.length > 0 ? (
                  <ol className="space-y-3">
                    {meeting.decisions.map((decision, index) => (
                      <li key={`${decision}-${index}`} className="flex gap-3 text-sm leading-6 text-zinc-700">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-700">
                          {index + 1}
                        </span>
                        {decision}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-sm text-zinc-500">No decisions found.</p>
                )}
              </section>
            </div>

            <section className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
              <SectionHeader
                icon={Mail}
                title="Follow-up Email"
                onCopy={() => copyText('Email', meeting.followUpEmail)}
              />
              <div className="whitespace-pre-wrap rounded-md border border-zinc-200 bg-zinc-50 p-4 text-sm leading-7 text-zinc-700">
                {meeting.followUpEmail || 'No follow-up email generated.'}
              </div>
            </section>

            <section className="rounded-lg border border-zinc-200 bg-white shadow-sm">
              <button
                className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-semibold text-zinc-950"
                type="button"
                onClick={() => setShowTranscript((value) => !value)}
              >
                View original transcript
                {showTranscript ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              {showTranscript && (
                <div className="border-t border-zinc-200 p-6">
                  <pre className="max-h-96 overflow-auto whitespace-pre-wrap rounded-md bg-zinc-50 p-4 text-sm leading-6 text-zinc-700">
                    {meeting.rawTranscript}
                  </pre>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default MeetingDetail
