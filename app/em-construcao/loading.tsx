import { Skeleton } from "@/components/ui/skeleton"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function EmConstrucaoLoading() {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="text-center space-y-4">
          <Skeleton className="mx-auto w-20 h-20 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-64 mx-auto" />
            <Skeleton className="h-4 w-96 mx-auto" />
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <Skeleton className="h-64 w-full rounded-lg" />
        </div>

        <div className="max-w-md mx-auto">
          <Skeleton className="h-32 w-full rounded-lg" />
        </div>
      </div>
    </DashboardLayout>
  )
}
