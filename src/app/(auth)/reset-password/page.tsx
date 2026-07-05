import { AuthShell } from "@/components/auth/auth-shell"
import { ResetPasswordForm } from "@/components/auth/auth-forms"

export default function ResetPasswordPage() {
  return (
    <AuthShell title="Set a new password" description="Choose a secure password for your mock DineOS session.">
      <ResetPasswordForm />
    </AuthShell>
  )
}
