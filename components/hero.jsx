import Image from "next/image"
import Link from "next/link"
import {
  Briefcase,
  Building,
  Gift,
  MapPin,
  Search,
  Star,
  Users,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const trending = ["Product Designer", "AI Engineering", "Dev-ops Engineer"]

const stats = [
  { icon: Briefcase, value: "50K", label: "Active Jobs" },
  { icon: Building, value: "12K", label: "Companies" },
  { icon: Users, value: "2M", label: "Job Seekers" },
  { icon: Star, value: "97%", label: "Satisfaction Rate" },
]

function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#050508]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Image
          src="/image/globe.png"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          className="object-cover object-[50%_28%]"
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[35%] bg-gradient-to-b from-[#050508] via-[#050508]/85 to-transparent"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 pt-28 text-center sm:px-6 sm:pt-32">
        <div className="flex items-center justify-center gap-3">
          <span
            aria-hidden
            className="hidden h-px w-12 bg-gradient-to-r from-transparent to-white/25 sm:block lg:w-20"
          />
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 text-[11px] tracking-[0.14em] uppercase backdrop-blur-sm">
            <Gift className="size-3.5 text-brand" aria-hidden />
            <span className="font-semibold text-white">50,000+</span>
            <span className="text-white/50">New jobs this month</span>
          </p>
          <span
            aria-hidden
            className="hidden h-px w-12 bg-gradient-to-l from-transparent to-white/25 sm:block lg:w-20"
          />
        </div>

        <h1 className="mt-6 text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
          Find Your Dream Job Today
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-balance text-white/55 sm:text-base">
          HireLoop connects top talent with world-class companies. Browse
          thousands of curated opportunities and land your next role – faster.
        </p>

        <form
          action="/jobs"
          method="get"
          className="mx-auto mt-8 flex w-full max-w-3xl flex-col gap-2 rounded-2xl border border-white/10 bg-[#0b0b12]/70 p-2 backdrop-blur-md sm:flex-row sm:items-center sm:gap-0 sm:rounded-xl sm:p-1.5"
        >
          <div className="flex flex-1 items-center gap-2 px-3">
            <Search className="size-4 shrink-0 text-white/35" aria-hidden />
            <label htmlFor="hero-job" className="sr-only">
              Job title, skill or company
            </label>
            <input
              id="hero-job"
              name="q"
              type="search"
              placeholder="Job title, skill or company"
              autoComplete="off"
              className="h-10 w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-white/35"
            />
          </div>

          <span
            aria-hidden
            className="mx-3 h-px bg-white/10 sm:mx-0 sm:h-6 sm:w-px"
          />

          <div className="flex flex-1 items-center gap-2 px-3">
            <MapPin className="size-4 shrink-0 text-white/35" aria-hidden />
            <label htmlFor="hero-location" className="sr-only">
              Location or Remote
            </label>
            <input
              id="hero-location"
              name="location"
              type="text"
              placeholder="Location or Remote"
              autoComplete="off"
              className="h-10 w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-white/35"
            />
          </div>

          <Button
            type="submit"
            size="icon"
            aria-label="Search jobs"
            className="h-10 w-full shrink-0 rounded-lg bg-brand text-white shadow-sm shadow-brand/40 hover:bg-brand/90 sm:size-10 sm:w-10"
          >
            <Search />
          </Button>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="text-white/35">Trending Position</span>
          {trending.map((item) => (
            <Link
              key={item}
              href="/jobs"
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-white/60 transition-colors hover:border-white/20 hover:text-white"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-14 sm:mt-16">
        <p className="mx-auto max-w-lg px-4 text-center text-xl font-medium text-balance text-white/85 sm:text-2xl">
          Assisting over 15,000 job seekers find their dream positions.
        </p>

        <div className="mx-auto mt-16 grid max-w-[1400px] grid-cols-2 gap-3 px-4 sm:mt-20 sm:gap-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/10 bg-[#0b0b12]/80 p-4 backdrop-blur-md sm:p-5"
            >
              <Icon aria-hidden className="size-4 text-white/45" />
              <p className="mt-6 text-3xl font-semibold text-white sm:text-4xl">
                {value}
              </p>
              <p className="mt-1 text-xs text-white/50 sm:text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="h-6" />
    </section>
  )
}

export { Hero }
