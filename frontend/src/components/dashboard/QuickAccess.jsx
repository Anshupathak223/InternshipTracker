import { Zap, CalendarPlus, FileText, StickyNote, Bell } from 'lucide-react'

const actions = [
  { label: 'Add Internship', icon: CalendarPlus, bg: 'bg-brand-100', color: 'text-brand-600' },
  { label: 'Manage Resumes', icon: FileText, bg: 'bg-blue-100', color: 'text-blue-600' },
  { label: 'Add Notes', icon: StickyNote, bg: 'bg-emerald-100', color: 'text-emerald-600' },
  { label: 'Set Reminder', icon: Bell, bg: 'bg-pink-100', color: 'text-pink-600' },
]

export default function QuickAccess() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm h-full">
      <div className="flex items-center gap-2 mb-4">
        <Zap size={18} className="text-brand-600" />
        <h3 className="font-semibold">Quick Access</h3>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {actions.map(({ label, icon: Icon, bg, color }) => (
          <button
            key={label}
            className={`${bg} rounded-xl p-4 flex flex-col items-center gap-2 text-sm font-medium hover:opacity-80 transition`}
          >
            <Icon className={color} size={26} />
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
