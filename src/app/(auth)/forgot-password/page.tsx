import { AuthShell } from "@/components/auth/auth-shell"
import { ForgotPasswordForm } from "@/components/auth/auth-forms"

export default function ForgotPasswordPage() {
  return (
    <AuthShell title="Recover access" description="Send a mock reset link to your restaurant email.">
      <ForgotPasswordForm />
    </AuthShell>
  )
}
