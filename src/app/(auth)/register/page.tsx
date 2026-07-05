import { AuthShell } from "@/components/auth/auth-shell"
import { RegisterForm } from "@/components/auth/auth-forms"

export default function RegisterPage() {
  return (
    <AuthShell title="Create your workspace" description="Start a mock Eozka DineOS account for your restaurant team.">
      <RegisterForm />
    </AuthShell>
  )
}
