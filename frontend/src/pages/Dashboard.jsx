import { Briefcase, CalendarCheck, Trophy, Clock } from 'lucide-react'
import StatCard from '../components/dashboard/StatCard'
import ProgressCard from '../components/dashboard/ProgressCard'
import UpcomingCard from '../components/dashboard/UpcomingCard'
import ApplicationsPreview from '../components/dashboard/ApplicationsPreview'
import QuickAccess from '../components/dashboard/QuickAccess'
import NextSteps from '../components/dashboard/NextSteps'
import RecentActivity from '../components/dashboard/RecentActivity'
import {
  statusCounts, monthlyProgress, upcoming, boardPreview, recentActivity, nextStep,
} from '../data/mockData'

export default function Dashboard() {
  const interviewRate = Math.round((statusCounts[1].value / statusCounts[0].value) * 100)

  const stats = [
    { label: 'Total Applications', value: 12, change: '↑ +2', icon: Briefcase, bg: 'bg-brand-100', iconColor: 'text-brand-600' },
    { label: 'Interviews', value: 3, change: '↑ +1', icon: CalendarCheck, bg: 'bg-pink-100', iconColor: 'text-pink-600' },
    { label: 'Offers', value: 1, change: '↑ +1', icon: Trophy, bg: 'bg-emerald-100', iconColor: 'text-emerald-600' },
    { label: 'Upcoming Deadlines', value: 2, change: 'Soon!', icon: Clock, bg: 'bg-orange-100', iconColor: 'text-orange-600' },
  ]

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-3xl font-bold">Good Afternoon, Arpita! 👋</h2>
        <p className="text-gray-500 mt-1">Here's a quick overview of your internship journey.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <ProgressCard statusCounts={statusCounts} monthlyProgress={monthlyProgress} interviewRate={interviewRate} />
        </div>
        <UpcomingCard items={upcoming} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <ApplicationsPreview board={boardPreview} />
        </div>
        <QuickAccess />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <NextSteps step={nextStep} />
        </div>
        <RecentActivity items={recentActivity} />
      </div>
    </div>
  )
}