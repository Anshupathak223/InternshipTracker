export default function StatCard({ label, value, change, icon: Icon, bg, iconColor }) {
  return (
    <div className={`${bg} rounded-2xl p-5 flex items-center gap-4`}>
      <div className="bg-white/70 rounded-xl p-3">
        <Icon className={iconColor} size={28} />
      </div>
      <div>
        <p className="text-sm text-gray-600">{label}</p>
        <div className="flex items-center gap-2">
          <span className="text-3xl font-bold">{value}</span>
          <span className="text-xs font-semibold text-green-600">{change}</span>
        </div>
      </div>
    </div>
  )
}