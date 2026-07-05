import { SimpleMarketingPage } from "@/components/marketing/site"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactPage() {
  return <SimpleMarketingPage eyebrow="Contact" title="Talk to the Eozka team" text="Use this polished mock form to represent sales and onboarding inquiries."><Card className="max-w-xl"><CardContent className="space-y-4 p-6"><Input label="Name" placeholder="Your name" /><Input label="Email" placeholder="you@restaurant.com" /><Textarea placeholder="Tell us about your restaurant" /><Button>Send message</Button></CardContent></Card></SimpleMarketingPage>
}
