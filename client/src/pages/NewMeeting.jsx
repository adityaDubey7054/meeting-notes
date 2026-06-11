import { useState } from 'react'
import { useNavigate } from 'react-router'
import toast from 'react-hot-toast'
import {
  ArrowRight,
  CheckCircle2,
  Clipboard,
  ClipboardCheck,
  FileText,
  Loader2,
  Mail,
  RotateCcw,
  Sparkles,
  Tags,
} from 'lucide-react'
import api from '../api/axios'
import Layout from '../components/Layout'

const tagStyles = [
  'bg-blue-50 text-blue-700 ring-blue-100',
  'bg-emerald-50 text-emerald-700 ring-emerald-100',
  'bg-amber-50 text-amber-700 ring-amber-100',
  'bg-rose-50 text-rose-700 ring-rose-100',
  'bg-violet-50 text-violet-700 ring-violet-100',
]

function NewMeeting() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [transcript, setTranscript] = useState('')
  const [meeting, setMeeting] = useState(null)
  const [emailDraft, setEmailDraft] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const analyzeMeeting = async (event) => {
    event.preventDefault()

    const cleanTranscript = transcript.trim()
    const cleanTitle = title.trim()

    if (!cleanTranscript) {
      toast.error('Please paste a meeting transcript')
      return
    }

    if (cleanTranscript.length < 100) {
      toast.error('Transcript must be at least 100 characters')
      return
    }

    try {
      setIsAnalyzing(true)
      const { data } = await api.post('/api/meetings/analyze', {
        transcript: cleanTranscript,
        title: cleanTitle || undefined,
      })

      setMeeting(data.meeting)
      setEmailDraft(data.meeting.followUpEmail || '')
      toast.success('Meeting analyzed')
    } catch (error) {
      toast.error(error.response?.data?.message || 'AI analysis failed')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailDraft)
      toast.success('Email copied')
    } catch (error) {
      toast.error('Could not copy email')
    }
  }

  const resetForm = () => {
    setTitle('')
    setTranscript('')
    setMeeting(null)
    setEmailDraft('')
  }

  return (
    <Layout>
      <div className="mx-auto max-w-6xl">
        <section className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-zinc-500">New Meeting</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950">
              Analyze meeting transcript
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600">
              Paste your transcript and MeetAI will create a summary, decisions, action items,
              tags, and a ready-to-send follow-up email.
            </p>
          </div>
        </section>

        {!meeting && (
          <form
            className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm sm:p-6"
            onSubmit={analyzeMeeting}
          >
            <div className="grid gap-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-800" htmlFor="title">
                  Meeting title <span className="font-normal text-zinc-400">(optional)</span>
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
                  placeholder="Weekly product sync"
                  disabled={isAnalyzing}
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label className="block text-sm font-medium text-zinc-800" htmlFor="transcript">
                    Transcript
                  </label>
                  <span className="text-xs text-zinc-500">{transcript.trim().length} characters</span>
                </div>
                <textarea
                  id="transcript"
                  value={transcript}
                  onChange={(event) => setTranscript(event.target.value)}
                  className="min-h-80 w-full resize-y rounded-md border border-zinc-300 bg-white px-3 py-3 text-sm leading-6 text-zinc-950 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-200"
                  placeholder="Paste your meeting transcript here..."
                  disabled={isAnalyzing}
                />
                <p className="mt-2 text-xs text-zinc-500">Minimum 100 characters required.</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {isAnalyzing ? (
                <div className="inline-flex items-center gap-3 rounded-md bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-700">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  AI is analyzing your meeting...
                </div>
              ) : (
                <p className="text-sm text-zinc-500">
                  Results are saved to your history after analysis.
                </p>
              )}

              <button
                type="submit"
                disabled={isAnalyzing}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isAnalyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Analyze with AI
              </button>
            </div>
          </form>
        )}

        {meeting && (
          <section className="animate-fade-in-up space-y-5">
            <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-zinc-950 text-white">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-zinc-500">Summary</p>
                  <h2 className="text-xl font-semibold tracking-tight text-zinc-950">
                    {meeting.title}
                  </h2>
                </div>
              </div>
              <p className="text-sm leading-7 text-zinc-700">{meeting.summary}</p>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  <h2 className="text-lg font-semibold text-zinc-950">Action Items</h2>
                </div>

                {meeting.actionItems?.length > 0 ? (
                  <div className="space-y-3">
                    {meeting.actionItems.map((item, index) => (
                      <div key={`${item.task}-${index}`} className="rounded-md border border-zinc-200 p-4">
                        <div className="flex gap-3">
                          <span className="mt-1 h-4 w-4 shrink-0 rounded border border-zinc-300" />
                          <div className="min-w-0 flex-1">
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
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-zinc-500">No action items found.</p>
                )}
              </div>

              <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-3">
                  <ClipboardCheck className="h-5 w-5 text-blue-600" />
                  <h2 className="text-lg font-semibold text-zinc-950">Decisions Made</h2>
                </div>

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
              </div>
            </div>

            <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-rose-600" />
                  <h2 className="text-lg font-semibold text-zinc-950">Follow-up Email</h2>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
                >
                  <Clipboard className="h-4 w-4" />
                  Copy Email
                </button>
              </div>
              <textarea
                value={emailDraft}
                onChange={(event) => setEmailDraft(event.target.value)}
                className="min-h-56 w-full resize-y rounded-md border border-zinc-300 bg-zinc-50 px-3 py-3 text-sm leading-6 text-zinc-800 outline-none transition focus:border-zinc-950 focus:bg-white focus:ring-2 focus:ring-zinc-200"
              />
            </div>

            {meeting.tags?.length > 0 && (
              <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-3">
                  <Tags className="h-5 w-5 text-violet-600" />
                  <h2 className="text-lg font-semibold text-zinc-950">Tags</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {meeting.tags.map((tag, index) => (
                    <span
                      key={`${tag}-${index}`}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium ring-1 ${
                        tagStyles[index % tagStyles.length]
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-100"
              >
                <RotateCcw className="h-4 w-4" />
                Analyze Another
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
              >
                Save to History
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        )}
      </div>
    </Layout>
  )
}

export default NewMeeting
