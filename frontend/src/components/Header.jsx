import { Search, Bell } from 'lucide-react'

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4">
      <div className="relative w-96 max-w-full">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search internships..."
          className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-brand-100/70 text-sm outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>

      <div className="flex items-center gap-5">
        <button className="relative">
          <Bell size={22} />
          <span className="absolute -top-1.5 -right-1.5 bg-pink-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
            2
          </span>
        </button>
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-brand-500 text-white flex items-center justify-center font-semibold">
            A
          </div>
          <span className="text-sm font-medium">Arpita Sen</span>
        </div>
      </div>
    </header>
  )
}