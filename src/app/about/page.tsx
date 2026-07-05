import { SimpleMarketingPage } from "@/components/marketing/site"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  return <SimpleMarketingPage eyebrow="About" title="Built for calm, precise service" text="Eozka DineOS is a production-quality SaaS showcase for restaurant operators, managers, chefs, and floor teams."><div className="grid gap-4 md:grid-cols-3">{["Premium UX", "Operational coverage", "Mock-first demo"].map((item) => <Card key={item}><CardContent className="p-6"><p className="font-semibold">{item}</p><p className="mt-2 text-sm text-muted-foreground">Designed to demonstrate the workflows and polish expected from a modern restaurant platform.</p></CardContent></Card>)}</div></SimpleMarketingPage>
}
