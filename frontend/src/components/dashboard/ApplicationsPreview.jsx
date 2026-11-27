import { Link } from 'react-router-dom'
import { LayoutGrid, ArrowRight, Plus } from 'lucide-react'

const columnStyles = {
  Wishlist: 'bg-brand-100 text-brand-700',
  Applied: 'bg-blue-100 text-blue-700',
  Interview: 'bg-emerald-100 text-emerald-700',
  Offer: 'bg-lime-100 text-lime-700',
}

export default function ApplicationsPreview({ board }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <LayoutGrid size={18} className="text-brand-600" />
          <h3 className="font-semibold">My Applications</h3>
        </div>
        <Link to="/kanban" className="text-xs text-brand-600 flex items-center gap-1">
          Go to Board <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {Object.entries(board).map(([status, cards]) => (
          <div key={status} className="bg-gray-50 rounded-xl p-2">
            <div className={`${columnStyles[status]} rounded-lg px-3 py-1.5 text-sm font-semibold mb-2`}>
              {status} ({cards.length})
            </div>
            <div className="space-y-2">
              {cards.map((card) => (
                <div key={card.id} className="bg-white rounded-lg p-3 shadow-sm">
                  <p className="font-semibold text-sm">{card.company}</p>
                  <p className="text-xs text-gray-500">{card.role}</p>
                  <span className="inline-block mt-2 text-[10px] bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full">
                    {card.tag}
                  </span>
                </div>
              ))}
              <button className="w-full text-xs text-gray-500 flex items-center justify-center gap-1 py-1">
                <Plus size={12} /> Add Card
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}