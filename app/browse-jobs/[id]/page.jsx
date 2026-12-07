import { notFound } from "next/navigation"
import {
  BadgeCheck,
  Bookmark,
  Briefcase,
  Building2,
  Calendar,
  Clock,
  MapPin,
  Users,
  Wallet,
} from "lucide-react"

import { SiteHeader } from "@/components/site-header"
import { getJobById, getJobs } from "@/lib/api/jobs"
import JobHeaderCard from "../components/jobHeaderCard"

const cardClass = "rounded-2xl border border-white/[0.08] bg-[#111116]"

const formatSalary = (job) => {
  const compact = (value) => {
    const amount = Number(value)

    if (!Number.isFinite(amount)) {
      return null
    }

    return amount >= 1000 ? `€${Math.round(amount / 1000)}k` : `€${amount}`
  }

  const min = compact(job.minSalary)
  const max = compact(job.maxSalary)

  if (min && max) {
    return `${min} – ${max}`
  }

  return min ?? max ?? "—"
}

const formatDeadline = (value) => {
  if (!value) {
    return "—"
  }

  const [year, month, day] = String(value).split("-").map(Number)

  if (!year || !month || !day) {
    return String(value)
  }

  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

const toBullets = (value) =>
  String(value ?? "")
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[-•*]\s*/, "").trim())
    .filter(Boolean)

const capitalize = (value) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : "—"

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className={`${cardClass} p-4`}>
      <div className="flex items-center gap-2 text-white/40">
        <Icon aria-hidden className="size-4" />
        <span className="text-[10px] font-semibold tracking-[0.08em] uppercase">
          {label}
        </span>
      </div>

      <p className="mt-2 truncate text-sm font-semibold text-white">{value}</p>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <section className={`${cardClass} p-6`}>
      <h2 className="border-b border-white/[0.08] pb-4 text-lg font-semibold text-white">
        {title}
      </h2>

      <div className="pt-4">{children}</div>
    </section>
  )
}

function BulletList({ items, fallback }) {
  if (!items.length) {
    return <p className="text-sm text-white/40">{fallback}</p>
  }

  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, index) => (
        <li
          key={`${index}-${item}`}
          className="flex gap-3 text-sm leading-relaxed text-white/60"
        >
          <span
            aria-hidden
            className="mt-2 size-1.5 shrink-0 rounded-full bg-white/30"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function DetailRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0E0E13] p-3">
      <Icon aria-hidden className="size-4 shrink-0 text-white/35" />

      <div className="min-w-0">
        <p className="text-[10px] font-semibold tracking-[0.08em] text-white/35 uppercase">
          {label}
        </p>
        <p className="mt-0.5 truncate text-sm text-white/75">{value}</p>
      </div>
    </div>
  )
}

export default async function JobDetailPage({ params }) {
  const { id } = await params

  let job = await getJobById(id)

//   try {
//     const data = await getJobs("")
//     const jobs = Array.isArray(data) ? data : []
//     job = jobs.find((item) => String(item._id) === String(id)) ?? null
//   } catch {
//     job = null
//   }

//   if (!job) {
//     notFound()
//   }

  const salary = formatSalary(job)
  const responsibilities = toBullets(job.responsibilities)
  const requirements = toBullets(job.requirements)
  const location = `${job.location ?? "—"}${job.isRemote ? " (Remote)" : ""}`
  const applicants =
    typeof job.applicants === "number"
      ? job.applicants.toLocaleString()
      : (job.applicants ?? "—")

  const description = [
    `${job.companyName ?? "This company"} is hiring a ${job.title ?? "new team member"}${
      job.location ? ` based in ${job.location}` : ""
    }.`,
    `This is a ${capitalize(job.jobType)} role${
      job.category ? ` in ${job.category}` : ""
    }${job.isRemote ? ", open to remote candidates" : ""}.`,
  ].join(" ")



  return (
    <div className="min-h-svh bg-[#050508] text-white">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl px-4 pt-24 pb-16 sm:px-6 lg:px-8">
        {/* Header */}
      <JobHeaderCard job={job} />

        {/* Quick facts */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard icon={Wallet} label="Salary Range" value={salary} />
          <StatCard icon={MapPin} label="Location" value={location} />
          <StatCard
            icon={Clock}
            label="Job Type"
            value={capitalize(job.jobType)}
          />
          <StatCard
            icon={Briefcase}
            label="Category"
            value={job.category ?? "—"}
          />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-6">
            <Section title="Job Description">
              <p className="text-sm leading-relaxed text-white/60">
                {description}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <DetailRow
                  icon={Calendar}
                  label="Application deadline"
                  value={formatDeadline(job.deadline)}
                />
                <DetailRow icon={Users} label="Applicants" value={applicants} />
                <DetailRow
                  icon={Wallet}
                  label="Salary frequency"
                  value={job.salaryFrequency ?? "—"}
                />
                <DetailRow
                  icon={MapPin}
                  label="Remote work"
                  value={job.isRemote ? "Allowed" : "On-site"}
                />
              </div>
            </Section>

            <Section title="Responsibilities">
              <BulletList
                items={responsibilities}
                fallback="The recruiter has not added responsibilities for this role yet."
              />
            </Section>

            <Section title="Requirements">
              <BulletList
                items={requirements}
                fallback="The recruiter has not added requirements for this role yet."
              />
            </Section>
          </div>

          {/* Company Overview */}
          <aside className={`${cardClass} h-fit p-6`}>
            <h2 className="text-lg font-semibold text-white">
              Company Overview
            </h2>

            <div className="mt-4 flex h-32 items-center justify-center rounded-xl border border-white/10 bg-[#0B0B0F] text-white/20">
              <Building2 aria-hidden className="size-10" />
            </div>

            <dl className="mt-5 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[11px] font-semibold tracking-[0.08em] text-white/40 uppercase">
                  Industry
                </dt>
                <dd className="text-right text-sm text-white/75">
                  {job.companyName ?? "—"}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-4">
                <dt className="text-[11px] font-semibold tracking-[0.08em] text-white/40 uppercase">
                  Location
                </dt>
                <dd className="text-right text-sm text-white/75">
                  {job.location ?? "—"}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-4">
                <dt className="text-[11px] font-semibold tracking-[0.08em] text-white/40 uppercase">
                  Applicants
                </dt>
                <dd className="text-right text-sm text-white/75">{applicants}</dd>
              </div>

              <div className="flex items-start justify-between gap-4">
                <dt className="text-[11px] font-semibold tracking-[0.08em] text-white/40 uppercase">
                  Posted
                </dt>
                <dd className="text-right text-sm text-white/75">
                  {job.posted ?? "—"}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              className="mt-5 w-full rounded-lg border border-white/10 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
            >
              Visit Website
            </button>
          </aside>
        </div>
      </main>
    </div>
  )
}
