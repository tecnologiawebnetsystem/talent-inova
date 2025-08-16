import { DashboardLayout } from "@/components/dashboard-layout"
import { DashboardStats } from "@/components/dashboard-stats"
import { RecentActivities } from "@/components/recent-activities"
import { QuickActions } from "@/components/quick-actions"
import { PerformanceCharts } from "@/components/performance-charts"
import { UserProfileSwitcher } from "@/components/user-profile-switcher"
import { IAAssistant } from "@/components/ia-assistant"
import { ChatWidget } from "@/components/chat-widget"
import { AutomationWidget } from "@/components/automation-widget"
import { AnalyticsWidget } from "@/components/analytics-widget"
import { ProjectWidget } from "@/components/project-widget"
import { IntegrationsWidget } from "@/components/integrations-widget"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Dashboard Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Visão geral do seu negócio</p>
          </div>
          <UserProfileSwitcher />
        </div>

        {/* Stats Cards */}
        <DashboardStats />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Charts - Takes 2 columns */}
          <div className="lg:col-span-2">
            <PerformanceCharts />
          </div>

          {/* Quick Actions - Takes 1 column */}
          <div>
            <QuickActions />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* IA Assistant - Takes 2 columns */}
          <div className="lg:col-span-2">
            <IAAssistant />
          </div>

          {/* Project Widget - Takes 1 column */}
          <div>
            <ProjectWidget />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnalyticsWidget />
          <AutomationWidget />
          <IntegrationsWidget />
        </div>

        {/* Recent Activities */}
        <RecentActivities />

        <ChatWidget />
      </div>
    </DashboardLayout>
  )
}
