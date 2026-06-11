import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import {
  BarChart3,
  Clock3,
  LogOut,
  Menu,
  PlusCircle,
  Sparkles,
  X,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: BarChart3 },
  { label: 'New Meeting', to: '/meetings/new', icon: PlusCircle },
  { label: 'History', to: '/history', icon: Clock3 },
]

function Layout({ children }) {
  const { user, logout } = useAuth()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const closeSidebar = () => setIsSidebarOpen(false)

  return (
    <div className="min-h-screen bg-[#f7f7f4] text-zinc-950">
      <div
        className={`fixed inset-0 z-30 bg-zinc-950/30 transition-opacity lg:hidden ${
          isSidebarOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={closeSidebar}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-zinc-200 bg-white transition-transform duration-200 lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-zinc-200 px-5">
          <Link className="flex items-center gap-2" to="/dashboard" onClick={closeSidebar}>
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-zinc-950 text-white">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight">MeetAI</span>
          </Link>
          <button
            className="rounded-md p-2 text-zinc-500 hover:bg-zinc-100 lg:hidden"
            type="button"
            onClick={closeSidebar}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-zinc-950 text-white'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        <div className="border-t border-zinc-200 p-4">
          <div className="mb-3 rounded-md bg-zinc-50 p-3">
            <p className="truncate text-sm font-semibold text-zinc-950">{user?.name}</p>
            <p className="mt-0.5 truncate text-xs text-zinc-500">{user?.email}</p>
          </div>
          <button
            className="flex w-full items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
            type="button"
            onClick={logout}
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex h-16 items-center border-b border-zinc-200 bg-[#f7f7f4]/90 px-4 backdrop-blur lg:hidden">
          <button
            className="rounded-md border border-zinc-200 bg-white p-2 text-zinc-700"
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link className="ml-3 flex items-center gap-2 font-semibold" to="/dashboard">
            <Sparkles className="h-5 w-5" />
            MeetAI
          </Link>
        </header>

        <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  )
}

export default Layout
