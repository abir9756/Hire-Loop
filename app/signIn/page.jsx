'use client'
import Link from "next/link"
import { Lock, Mail } from "lucide-react"

import { AuthShell } from "@/components/auth-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"
import { useSearchParams } from "next/navigation"



const fieldClass =
  "h-11 border-white/10 bg-white/[0.04] pl-10 text-white placeholder:text-white/30 focus-visible:border-brand/60 focus-visible:ring-brand/20"

export default function SignInPage() {
  const searchParams = useSearchParams()
  const redirect = searchParams.get("redirect") ?? "/"
  const handleSignIn = async(e) =>{
      e.preventDefault();
      const formData = new FormData(e.target);
      const user = Object.fromEntries(formData.entries());
     
  
      const {data ,error} = await authClient.signIn.email({
        email: user.email,
        password: user.password,
         callbackURL  : redirect
      });
      console.log(data)
      console.log(user)
    }
  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to continue your job search."
    >
      <form className="space-y-4" onSubmit={handleSignIn}>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-white/70">
            Email
          </label>
          <div className="relative">
            <Mail
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/30"
            />
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              className={fieldClass}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-white/70"
            >
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-brand/90 transition-colors hover:text-brand"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/30"
            />
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              className={fieldClass}
            />
          </div>
        </div>

        <Button
          type="submit"
          className="h-11 w-full rounded-lg bg-brand text-sm font-medium text-white shadow-sm shadow-brand/40 hover:bg-brand/90"
        >
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-white/45">
        Don&apos;t have an account?{" "}
        <Link
          href="/signUp"
          className="font-medium text-brand transition-colors hover:text-brand/80"
        >
          Create one
        </Link>
      </p>
    </AuthShell>
  )
}
