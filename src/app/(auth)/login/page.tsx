import { AuthShell } from "@/components/auth/auth-shell"
import { LoginForm } from "@/components/auth/auth-forms"

export default function LoginPage() {
  return (
    <AuthShell title="Welcome back" description="Sign in to run tonight's service with calm precision.">
      <LoginForm />
    </AuthShell>
  )
}
