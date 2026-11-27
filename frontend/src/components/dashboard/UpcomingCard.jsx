import { Link } from 'react-router-dom'
import { CalendarDays, ArrowRight } from 'lucide-react'

export default function UpcomingCard({ items }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <CalendarDays size={18} className="text-brand-600" />
          <h3 className="font-semibold">Upcoming</h3>
        </div>
        <Link to="/calendar" className="text-xs text-brand-600 flex items-center gap-1">
          View Calendar <ArrowRight size={14} />
        </Link>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-3 border-l-4 border-brand-500 bg-brand-50 rounded-xl p-3">
            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center font-bold text-brand-600">
              {item.company[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm">{item.company}</p>
              <p className="text-xs text-gray-500 truncate">{item.role}</p>
              <p className="text-xs text-gray-500 mt-1">{item.date}</p>
            </div>
            <span className="text-[11px] font-medium bg-orange-100 text-orange-700 px-2 py-1 rounded-full whitespace-nowrap">
              {item.action}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}