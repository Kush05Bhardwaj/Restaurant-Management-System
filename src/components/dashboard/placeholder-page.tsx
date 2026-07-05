import { LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SkeletonCard } from "@/components/skeletons"

export function PlaceholderPage({ title, description, icon: Icon }: { title: string; description: string; icon: LucideIcon }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Application shell</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{title} workspace</CardTitle>
            <CardDescription>Business workflows will be built in the next phase.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
              <Icon className="mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="text-lg font-semibold">{title} module ready</h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                The route, layout, spacing, empty state, and action placement are prepared for feature work.
              </p>
              <Button className="mt-4">Primary action</Button>
            </div>
          </CardContent>
        </Card>
        <SkeletonCard />
      </div>
    </div>
  )
}
