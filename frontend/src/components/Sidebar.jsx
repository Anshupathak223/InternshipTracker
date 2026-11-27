import { NavLink } from 'react-router-dom'
import {
  Rocket, LayoutDashboard, Briefcase, LayoutGrid, CalendarDays,
  BookOpen, FileText, BarChart3, Settings, LogOut,
} from 'lucide-react'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/applications', label: 'My Applications', icon: Briefcase },
  { to: '/kanban', label: 'Kanban Board', icon: LayoutGrid },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/interview-prep', label: 'Interview Prep', icon: BookOpen },
  { to: '/resumes', label: 'Resume Vault', icon: FileText },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 bg-brand-100/60 border-r border-brand-200 p-4 flex flex-col">
      <div className="flex items-center gap-3 px-2 py-3 mb-4">
        <Rocket className="text-brand-600" size={32} />
        <div>
          <h1 className="text-xl font-bold leading-tight">InternFlow</h1>
          <p className="text-xs text-gray-500">Track. Apply. Grow.</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                isActive
                  ? 'bg-brand-200 text-brand-700'
                  : 'text-gray-700 hover:bg-brand-100'
              }`
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </nav>

      <button className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-brand-100 transition">
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  )
}