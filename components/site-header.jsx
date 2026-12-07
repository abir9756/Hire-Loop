"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"



const primaryLink = buttonVariants({
  size: "lg",
  className:
    "h-9 rounded-lg bg-brand px-4 text-sm font-medium text-brand-foreground shadow-sm shadow-brand/30 hover:bg-brand/90",
})

function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { data: session } = authClient.useSession()
  const navigation = [
  { label: "Browse Jobs", href: "/browse-jobs" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "/pricing" },
  { label: "Dashboard", href: `/dashboard/${session?.user?.role || "seeker"}` },
]

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    const desktop = window.matchMedia("(min-width: 768px)")
    function onDesktopChange() {
      if (desktop.matches) {
        setOpen(false)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    desktop.addEventListener("change", onDesktopChange)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
      desktop.removeEventListener("change", onDesktopChange)
    }
  }, [])
  const handleSignOut = async() =>{
    await authClient.signOut()
  }

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-20 w-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Hireloop home"
          className="shrink-0 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          <Image
            src="/image/logo.png"
            alt="hireloop"
            width={154}
            height={44}
            preload
            className="h-8 w-auto"
          />
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <nav aria-label="Main" className="flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-white/60 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <span aria-hidden className="mx-2 h-6 w-px bg-white/10" />

          {session?.user ? (
            <>
            <span>welcome,{session.user.name}</span>
             <Button onClick={handleSignOut} className={cn(primaryLink, "ml-1")}>
                Sign Out
              </Button>
              </>
          ) : (
            <>
              {" "}
              <Link
                href="/signIn"
                className="px-2 text-sm font-medium text-brand transition-colors hover:text-brand/80"
              >
                Sign In
              </Link>
              <Link href="/signUp" className={cn(primaryLink, "ml-1")}>
                Get Started
              </Link>
            </>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="text-white/70 hover:bg-white/10 hover:text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {open ? (
        <div
          id="site-menu"
          className="animate-in border-t border-white/10 bg-[#08080d]/95 px-4 py-3 backdrop-blur-xl duration-200 fade-in-0 slide-in-from-top-2 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {session?.user ? (
             <>
            <span>welcome,{session.user.name}</span>
            
             <Button onClick={handleSignOut} className={cn(primaryLink, "ml-1")}>
                Sign Out
              </Button>
              </>
          ) : (
            <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-4">
              <Link
                href="/signIn"
                onClick={() => setOpen(false)}
                className={buttonVariants({
                  variant: "ghost",
                  className:
                    "h-10 w-full text-brand hover:bg-white/5 hover:text-brand",
                })}
              >
                Sign In
              </Link>
              <Link
                href="/signUp"
                onClick={() => setOpen(false)}
                className={cn(primaryLink, "w-full")}
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      ) : null}
    </header>
  )
}

export { SiteHeader }
