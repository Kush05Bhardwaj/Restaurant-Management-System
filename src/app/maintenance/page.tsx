import { SimpleMarketingPage } from "@/components/marketing/site"
import { Card, CardContent } from "@/components/ui/card"

export default function MaintenancePage() {
  return <SimpleMarketingPage eyebrow="Maintenance" title="Service window in progress" text="This page is ready for planned downtime messaging in production."><Card><CardContent className="p-6 text-muted-foreground">All systems are being tuned for the next service. The dashboard demo remains available from the navigation.</CardContent></Card></SimpleMarketingPage>
}
