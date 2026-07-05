"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { motion } from "framer-motion"
import { CheckCircle2, Eye, EyeOff, Fingerprint, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/components/providers/AuthProvider"
import { useToast } from "@/components/providers/ToastProvider"
import { FormError } from "@/components/error-states"
import { DemoRole, roleHome, roleLabels, roleOptions } from "@/lib/roles"

function PasswordField({
  value,
  onChange,
  error,
  label = "Password",
  placeholder = "Enter password",
}: {
  value: string
  onChange: (value: string) => void
  error?: string
  label?: string
  placeholder?: string
}) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <Input
        label={label}
        type={show ? "text" : "password"}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        error={error}
        className="pr-10"
      />
      <button
        type="button"
        onClick={() => setShow((current) => !current)}
        className="absolute right-3 top-9 text-muted-foreground hover:text-foreground"
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  )
}

function SocialButtons() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Button variant="outline" type="button"><Fingerprint className="h-4 w-4" /> SSO</Button>
      <Button variant="outline" type="button"><Mail className="h-4 w-4" /> Google</Button>
    </div>
  )
}

export function LoginForm() {
  const router = useRouter()
  const { login } = useAuth()
  const { toast } = useToast()
  const [email, setEmail] = useState("owner@eozka.test")
  const [password, setPassword] = useState("dineos123")
  const [remember, setRemember] = useState(true)
  const [role, setRole] = useState<DemoRole>("owner")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setError("")
    if (!email.includes("@")) return setError("Enter a valid email address.")
    if (password.length < 6) return setError("Password must be at least 6 characters.")
    setLoading(true)
    try {
      await login(email, password, role)
      if (remember) window.localStorage.setItem("dineos-remember", "true")
      toast({ title: `Welcome, ${roleLabels[role]}`, description: "Mock session created.", variant: "success" })
      router.push(roleHome[role])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div className="space-y-3 rounded-lg border bg-muted/30 p-3">
        <div>
          <p className="text-sm font-medium">Choose demo role</p>
          <p className="text-xs text-muted-foreground">One click changes the landing dashboard and permissions.</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {roleOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setRole(option)
                setEmail(`${option.replace("-", ".")}@eozka.test`)
              }}
              className={`rounded-md border px-3 py-2 text-left text-sm transition hover:border-primary ${role === option ? "border-primary bg-primary text-primary-foreground" : "bg-background"}`}
            >
              {roleLabels[option]}
            </button>
          ))}
        </div>
      </div>
      <SocialButtons />
      <div className="flex items-center gap-3"><Separator className="flex-1" /><span className="text-xs text-muted-foreground">or</span><Separator className="flex-1" /></div>
      {error && <FormError message={error} />}
      <Input label="Email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="owner@eozka.test" />
      <PasswordField value={password} onChange={setPassword} />
      <div className="flex items-center justify-between gap-3 text-sm">
        <label className="flex items-center gap-2 text-muted-foreground">
          <Checkbox checked={remember} onCheckedChange={(checked) => setRemember(Boolean(checked))} />
          Remember me
        </label>
        <Link href="/forgot-password" className="font-medium text-foreground hover:underline">Forgot password?</Link>
      </div>
      <Button className="w-full" loading={loading}>Sign in</Button>
      <p className="text-center text-sm text-muted-foreground">
        New to DineOS? <Link className="font-medium text-foreground hover:underline" href="/register">Create account</Link>
      </p>
    </form>
  )
}

export function RegisterForm() {
  const router = useRouter()
  const { register } = useAuth()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setError("")
    if (name.trim().length < 2) return setError("Enter your full name.")
    if (!email.includes("@")) return setError("Enter a valid email address.")
    if (password.length < 8) return setError("Password must be at least 8 characters.")
    setLoading(true)
    try {
      await register({ name, email, password })
      router.push("/dashboard")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to register.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <SocialButtons />
      <div className="flex items-center gap-3"><Separator className="flex-1" /><span className="text-xs text-muted-foreground">or</span><Separator className="flex-1" /></div>
      {error && <FormError message={error} />}
      <Input label="Full name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Aarav Mehta" />
      <Input label="Work email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@restaurant.com" />
      <PasswordField value={password} onChange={setPassword} placeholder="Create password" />
      <Button className="w-full" loading={loading}>Create account</Button>
      <p className="text-center text-sm text-muted-foreground">
        Already have an account? <Link className="font-medium text-foreground hover:underline" href="/login">Sign in</Link>
      </p>
    </form>
  )
}

export function ForgotPasswordForm() {
  const { requestPasswordReset } = useAuth()
  const [email, setEmail] = useState("")
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setError("")
    setLoading(true)
    try {
      await requestPasswordReset(email)
      setSent(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send reset link.")
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return <SuccessMessage title="Reset link sent" description="Check your inbox for the mock reset link." href="/reset-password" label="Continue to reset" />
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      {error && <FormError message={error} />}
      <Input label="Email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@restaurant.com" />
      <Button className="w-full" loading={loading}>Send reset link</Button>
      <Link className="block text-center text-sm font-medium hover:underline" href="/login">Back to sign in</Link>
    </form>
  )
}

export function ResetPasswordForm() {
  const { resetPassword } = useAuth()
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [done, setDone] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    setError("")
    if (password !== confirm) return setError("Passwords do not match.")
    setLoading(true)
    try {
      await resetPassword(password)
      setDone(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to reset password.")
    } finally {
      setLoading(false)
    }
  }

  if (done) return <SuccessMessage title="Password updated" description="Your mock account is ready to use." href="/login" label="Sign in" />

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      {error && <FormError message={error} />}
      <PasswordField value={password} onChange={setPassword} label="New password" />
      <PasswordField value={confirm} onChange={setConfirm} label="Confirm password" />
      <Button className="w-full" loading={loading}>Reset password</Button>
    </form>
  )
}

function SuccessMessage({ title, description, href, label }: { title: string; description: string; href: string; label: string }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="space-y-5 text-center">
      <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      </div>
      <Button asChild className="w-full"><Link href={href}>{label}</Link></Button>
    </motion.div>
  )
}
