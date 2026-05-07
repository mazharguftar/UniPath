import { StatsCards } from '@/components/dashboard/stats-cards'
import { UniversityCards } from '@/components/dashboard/university-cards'
import { ScholarshipPanel } from '@/components/dashboard/scholarship-panel'
import { MeritCalculator } from '@/components/dashboard/merit-calculator'
import { EntryTestPanel } from '@/components/dashboard/entry-test-panel'
import { AIChatbot } from '@/components/dashboard/ai-chatbot'

export default function DashboardPage() {
  return (
    <>
      <div className="flex flex-col gap-6">
        {/* Page header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Welcome back! Here&apos;s your admission overview.
          </p>
        </div>

        {/* Stats */}
        <StatsCards />

        {/* University recommendations */}
        <UniversityCards />

        {/* Scholarships */}
        <ScholarshipPanel />

        {/* Merit Calculator + Entry Test — side by side on larger screens */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MeritCalculator />
          <EntryTestPanel />
        </div>
      </div>

      {/* Floating AI chatbot */}
      <AIChatbot />
    </>
  )
}
