import Image from "next/image"
import Link from "next/link"
import { Briefcase } from "lucide-react"

import { Button } from "@/components/ui/button"

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4 shrink-0">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.88-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28a7.2 7.2 0 0 1 0-4.56V6.63H1.29a12 12 0 0 0 0 10.74l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.63l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  )
}

function AuthShell({ title, description, children }) {
  return (
    <section className="relative min-h-svh overflow-hidden bg-[#050508]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[460px] w-[720px] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px]" />
        <div className="absolute inset-x-0 bottom-0 h-[42vh] min-h-[300px]">
          <Image
            src="/image/globe.png"
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            className="object-cover object-[50%_48%] opacity-75"
          />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#050508] via-[#050508]/70 to-transparent" />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-md flex-col justify-center px-4 py-28 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-[#0b0b12]/85 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-8">
          <div className="flex size-11 items-center justify-center rounded-xl border border-brand/30 bg-brand/15">
            <Briefcase className="size-5 text-brand" aria-hidden />
          </div>

          <h1 className="mt-5 text-2xl font-semibold tracking-tight text-white">
            {title}
          </h1>
          <p className="mt-1.5 text-sm text-white/45">{description}</p>

          <Button
            type="button"
            variant="outline"
            className="mt-6 h-11 w-full gap-2 border-white/10 bg-white/[0.04] text-sm font-medium text-white hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
          >
            <GoogleIcon />
            Continue with Google
          </Button>

          <div className="my-6 flex items-center gap-3">
            <span aria-hidden className="h-px flex-1 bg-white/10" />
            <span className="text-xs text-white/35">
              or continue with email
            </span>
            <span aria-hidden className="h-px flex-1 bg-white/10" />
          </div>

          {children}
        </div>

        <p className="mt-6 text-center text-xs text-white/30">
          <Link href="/" className="transition-colors hover:text-white/60">
            ← Back to homepage
          </Link>
        </p>
      </div>
    </section>
  )
}

export { AuthShell }
