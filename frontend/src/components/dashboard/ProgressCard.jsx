import { TrendingUp } from 'lucide-react'
import {
  PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts'

export default function ProgressCard({ statusCounts, monthlyProgress, interviewRate }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm h-full">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp size={18} className="text-brand-600" />
        <h3 className="font-semibold">Your Progress</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="flex items-center gap-4">
          <div className="relative w-36 h-36 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusCounts} dataKey="value" innerRadius={42} outerRadius={64} paddingAngle={2}>
                  {statusCounts.map((s) => (
                    <Cell key={s.name} fill={s.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold">{interviewRate}%</span>
              <span className="text-[10px] text-gray-500">Interview Rate</span>
            </div>
          </div>

          <ul className="space-y-2 text-sm">
            {statusCounts.map((s) => (
              <li key={s.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                <span className="text-gray-600">{s.name}</span>
                <span className="font-semibold ml-auto pl-4">{s.value}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyProgress}>
              <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis tickLine={false} axisLine={false} fontSize={12} width={28} />
              <Tooltip />
              <Area type="monotone" dataKey="apps" stroke="#8b5cf6" fill="#ddd6fe" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}