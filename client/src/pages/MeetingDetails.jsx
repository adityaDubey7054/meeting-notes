import { Link, useParams } from 'react-router'
import { ArrowLeft } from 'lucide-react'

function MeetingDetails() {
  const { id } = useParams()

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <section className="mx-auto max-w-3xl">
        <Link className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-950" to="/dashboard">
          <ArrowLeft className="h-4 w-4" />
          Dashboard
        </Link>
        <div className="mt-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-950">Meeting details</h1>
          <p className="mt-2 text-slate-600">Meeting ID: {id}</p>
        </div>
      </section>
    </main>
  )
}

export default MeetingDetails
