import { Clock } from 'lucide-react'

export default function RecentActivity({ items }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm h-full">
      <div className="flex items-center gap-2 mb-4">
        <Clock size={18} className="text-brand-600" />
        <h3 className="font-semibold">Recent Activity</h3>
      </div>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.id} className="flex gap-3">
            <span className="mt-1.5 w-2.5 h-2.5 rounded-full bg-brand-500 shrink-0" />
            <div>
              <p className="text-sm">{item.text}</p>
              <p className="text-xs text-gray-400">{item.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}