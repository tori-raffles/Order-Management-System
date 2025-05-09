import { StatisticsDashboard } from "@/components/statistics/statistics-dashboard"

export default function StatisticsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Statistics Dashboard</h1>
      </div>

      <StatisticsDashboard />
    </div>
  )
}
