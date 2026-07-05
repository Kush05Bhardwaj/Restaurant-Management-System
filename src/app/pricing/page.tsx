import { SimpleMarketingPage } from "@/components/marketing/site"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const plans = [
  ["Starter", "$99", "Single-location service teams"],
  ["Pro", "$249", "Growing restaurants with kitchen and inventory workflows"],
  ["Enterprise", "Custom", "Multi-site groups and advanced integrations"],
]

export default function PricingPage() {
  return <SimpleMarketingPage eyebrow="Pricing" title="Plans for serious restaurant teams" text="Transparent SaaS packaging for a product demo. Billing is mocked in this showcase."><div className="grid gap-4 md:grid-cols-3">{plans.map(([name, price, text]) => <Card key={name}><CardHeader><CardTitle>{name}</CardTitle></CardHeader><CardContent><p className="text-3xl font-semibold">{price}</p><p className="mt-3 text-sm text-muted-foreground">{text}</p><Button className="mt-6 w-full">Choose plan</Button></CardContent></Card>)}</div></SimpleMarketingPage>
}
