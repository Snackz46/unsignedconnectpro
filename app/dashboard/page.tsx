
import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import KpiCards from "@/components/KpiCards"
import { Suspense } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function DashboardPage() {
  const session = await getSession()
  if (!session) {
    redirect('/')
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {session.user.email}.</p>
      </div>

      <Suspense fallback={<DashboardSkeleton />}>
        <KpiCards />
      </Suspense>

      <Card>
        <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
        <CardContent>
            <p className="text-muted-foreground">More features coming soon...</p>
        </CardContent>
      </Card>

    </div>
  )
}

function DashboardSkeleton() {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
                <Card key={i}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <div className="h-4 bg-gray-700 rounded w-1/3"></div>
                    </CardHeader>
                    <CardContent>
                        <div className="h-8 bg-gray-700 rounded w-1/2"></div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
