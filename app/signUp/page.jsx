"use client"

import Link from "next/link"
import { Lock, Mail, User } from "lucide-react"

import { AuthShell } from "@/components/auth-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"




const fieldClass =
  "h-11 border-white/10 bg-white/[0.04] pl-10 text-white placeholder:text-white/30 focus-visible:border-brand/60 focus-visible:ring-brand/20"

export  default function SignUpPage() {
  const handleSignUp = async(e) =>{
    e.preventDefault();
    const formData = new FormData(e.target);
    const user = Object.fromEntries(formData.entries());
   

    const {data ,error} = await authClient.signUp.email({
      name: user.name,
      email: user.email,
      password: user.password
    });
    console.log(data)
    console.log(user)
  }
  return (
    <AuthShell
      title="Create your account"
      description="Join thousands of job seekers finding their dream roles."
    >
      <form className="space-y-4" onSubmit={handleSignUp}>
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-white/70">
            Full name
          </label>
          <div className="relative">
            <User
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/30"
            />
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Jane Doe"
              autoComplete="name"
              className={fieldClass}
            />
          </div>
        </div>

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
          <label
            htmlFor="password"
            className="text-sm font-medium text-white/70"
          >
            Password
          </label>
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
              autoComplete="new-password"
              className={fieldClass}
            />
          </div>
          <p className="text-xs text-white/30">Use at least 8 characters.</p>
        </div>

        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-white/45">
          <input
            type="checkbox"
            name="terms"
            className="mt-0.5 size-4 shrink-0 rounded border-white/20 bg-white/5 accent-[var(--brand)]"
          />
          <span>
            I agree to the{" "}
            <Link
              href="/terms"
              className="text-white/70 underline-offset-4 hover:text-white hover:underline"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-white/70 underline-offset-4 hover:text-white hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        <Button
          type="submit"
          className="h-11 w-full rounded-lg bg-brand text-sm font-medium text-white shadow-sm shadow-brand/40 hover:bg-brand/90"
        >
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-white/45">
        Already have an account?{" "}
        <Link
          href="/signIn"
          className="font-medium text-brand transition-colors hover:text-brand/80"
        >
          Sign in
        </Link>
      </p>
    </AuthShell>
  )
}
