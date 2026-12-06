import Link from "next/link"
import {
  Briefcase,
  Code2,
  FlaskConical,
  MapPin,
  Megaphone,
  Palette,
  Plus,
  Server,
  Users,
} from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { getJobs } from "@/lib/api/jobs"
import { JobActions } from "@/app/components/JobActions"



const FREQUENCY_SHORT = {
  "per hour": "hr",
  "per day": "day",
  "per week": "wk",
  "per month": "mo",
  "per year": "yr",
}

const CATEGORY_VISUALS = {
  "Engineering & Tech": {
    icon: Code2,
    className:
      "from-sky-500/25 to-sky-500/5 text-sky-300 ring-sky-400/20",
  },
  Design: {
    icon: Palette,
    className:
      "from-orange-500/25 to-orange-500/5 text-orange-300 ring-orange-400/20",
  },
  Infrastructure: {
    icon: Server,
    className:
      "from-cyan-500/25 to-cyan-500/5 text-cyan-300 ring-cyan-400/20",
  },
  Marketing: {
    icon: Megaphone,
    className:
      "from-fuchsia-500/25 to-fuchsia-500/5 text-fuchsia-300 ring-fuchsia-400/20",
  },
  Product: {
    icon: Briefcase,
    className:
      "from-violet-500/25 to-violet-500/5 text-violet-300 ring-violet-400/20",
  },
  Quality: {
    icon: FlaskConical,
    className:
      "from-amber-500/25 to-amber-500/5 text-amber-300 ring-amber-400/20",
  },
}

const statusStyles = {
  active: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  expired: "border-white/10 bg-white/5 text-white/45",
}

const getVisual = (category) =>
  CATEGORY_VISUALS[category] ?? {
    icon: Briefcase,
    className: "from-white/15 to-white/5 text-white/70 ring-white/10",
  }

const formatAmount = (value, frequency) => {
  const amount = Number(value)

  if (!Number.isFinite(amount)) {
    return String(value)
  }

  if (frequency === "per year" && amount >= 1000) {
    return `${Math.round(amount / 1000)}k`
  }

  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(
    amount
  )
}

const formatCompensation = (job) => {
  if (job.minSalary == null || job.maxSalary == null) {
    return "—"
  }

  const short =
    FREQUENCY_SHORT[job.salaryFrequency] ??
    (job.salaryFrequency
      ? String(job.salaryFrequency).replace("per ", "")
      : "")
  const suffix = short ? ` / ${short}` : ""

  return `€${formatAmount(job.minSalary, job.salaryFrequency)} – €${formatAmount(
    job.maxSalary,
    job.salaryFrequency
  )}${suffix}`
}

const formatDeadline = (deadline) => {
  if (!deadline) {
    return "—"
  }

  const date = new Date(deadline)

  if (Number.isNaN(date.getTime())) {
    return "—"
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  })
}

const formatLocation = (job) => {
  const location = job.location?.trim()

  if (job.isRemote) {
    return location ? `Remote (${location})` : "Remote"
  }

  return location || "—"
}

const getStatus = (job) => {
  if (job.status) {
    return String(job.status).toLowerCase()
  }

  if (!job.deadline) {
    return "active"
  }

  const deadline = new Date(job.deadline)

  if (Number.isNaN(deadline.getTime())) {
    return "active"
  }

  return deadline.getTime() < Date.now() ? "expired" : "active"
}

const formatPosted = (job) => {
  if (job.posted) {
    return job.posted
  }

  if (!job.createdAt) {
    return "Recently posted"
  }

  const created = new Date(job.createdAt).getTime()

  if (Number.isNaN(created)) {
    return "Recently posted"
  }

  const days = Math.floor((Date.now() - created) / 86_400_000)

  if (days <= 0) {
    return "Posted today"
  }

  if (days === 1) {
    return "Posted 1d ago"
  }

  if (days < 14) {
    return `Posted ${days}d ago`
  }

  return `Posted ${Math.floor(days / 14)}w ago`
}

const headingClass =
  "px-4 py-4 text-left text-[11px] font-semibold tracking-[0.08em] whitespace-nowrap text-white/40 uppercase"

const cellClass = "px-4 py-4 align-middle"

export default async function RecruiterJobsPage() {
  
  let jobs = []
  let usingDemo = false

  try {
    const data = await getJobs()
    jobs = Array.isArray(data) ? data : []
  } catch {
    jobs = []
    usingDemo = true
  }

  return (
    <div className="mx-auto min-h-svh w-full max-w-6xl bg-[#050508] px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm">
        <span className="text-white/45">Manage Jobs</span>
        <span aria-hidden className="text-white/25">
          /
        </span>
        <span className="text-white/85">Job Listings &amp; Postings</span>
      </nav>

      {/* Page heading + primary action */}
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-heading text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-white sm:text-3xl">
              Manage Job Posts
            </h1>

            {usingDemo ? (
              <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium tracking-wide text-white/40 uppercase">
                Preview data
              </span>
            ) : null}
          </div>

          <p className="text-sm text-white/55">
            Review live listings, monitor applicants, and update job details
            across your organization.
          </p>
        </div>

        <Link
          href="/dashboard/recruiter/jobs/new"
          className={cn(
            buttonVariants(),
            "h-10 gap-2 rounded-lg bg-[#5C53FE] px-4 text-sm font-medium text-white shadow-sm shadow-[#5C53FE]/30 hover:bg-[#7B74FF]"
          )}
        >
          <Plus aria-hidden />
          New Job Post
        </Link>
      </header>

      {/* Postings table */}
      <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0C0C11] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.07]">
                <th scope="col" className={cn(headingClass, "pl-4 sm:pl-5")}>
                  Job title &amp; dept
                </th>

                <th
                  scope="col"
                  className={cn(headingClass, "hidden lg:table-cell")}
                >
                  Company &amp; location
                </th>

                <th
                  scope="col"
                  className={cn(headingClass, "hidden sm:table-cell")}
                >
                  Type
                </th>

                <th
                  scope="col"
                  className={cn(headingClass, "hidden xl:table-cell")}
                >
                  Compensation
                </th>

                <th
                  scope="col"
                  className={cn(headingClass, "hidden lg:table-cell")}
                >
                  Applicants
                </th>

                <th scope="col" className={headingClass}>
                  Status
                </th>

                <th
                  scope="col"
                  className={cn(headingClass, "hidden xl:table-cell")}
                >
                  Deadline
                </th>

                <th
                  scope="col"
                  className={cn(headingClass, "pr-4 text-right sm:pr-5")}
                >
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {jobs.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-14 text-center text-sm text-white/45"
                  >
                    No job posts yet. Create your first job post to get started.
                  </td>
                </tr>
              ) : (
                jobs.map((job) => {
                  const status = getStatus(job)
                  const visual = getVisual(job.category)
                  const Icon = visual.icon

                  return (
                    <tr
                      key={job._id ?? job.id}
                      className="border-b border-white/[0.06] transition-colors last:border-b-0 hover:bg-white/[0.02]"
                    >
                      {/* Job title & department */}
                      <td className={cn(cellClass, "pl-4 sm:pl-5")}>
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              "flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ring-1 ring-inset",
                              visual.className
                            )}
                            aria-hidden
                          >
                            <Icon className="size-[18px]" />
                          </span>

                          <div className="min-w-0">
                            <p className="max-w-[180px] truncate font-medium text-[#EDEDEF] sm:max-w-[260px] xl:max-w-[300px]">
                              {job.title ?? "Untitled role"}
                            </p>

                            <p className="max-w-[180px] truncate text-xs text-white/45 sm:max-w-[260px] xl:max-w-[300px]">
                              {job.category ?? "Uncategorized"}
                            </p>

                            <p className="mt-0.5 flex max-w-[180px] items-center gap-1 truncate text-[11px] text-white/40 sm:max-w-[260px] lg:hidden">
                              <span className="truncate">
                                {job.companyName ?? "—"}
                              </span>
                              <span aria-hidden>·</span>
                              <span className="truncate">
                                {formatLocation(job)}
                              </span>
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Company & location */}
                      <td
                        className={cn(cellClass, "hidden lg:table-cell")}
                      >
                        <p className="max-w-[190px] truncate text-white/85">
                          {job.companyName ?? "—"}
                        </p>

                        <p className="mt-0.5 flex max-w-[190px] items-center gap-1 text-xs text-white/45">
                          <MapPin
                            aria-hidden
                            className="size-3 shrink-0 text-white/35"
                          />
                          <span className="truncate">
                            {formatLocation(job)}
                          </span>
                        </p>
                      </td>

                      {/* Job type */}
                      <td
                        className={cn(
                          cellClass,
                          "hidden sm:table-cell"
                        )}
                      >
                        <span className="inline-flex items-center whitespace-nowrap rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium capitalize text-white/70">
                          {job.jobType ?? "—"}
                        </span>
                      </td>

                      {/* Compensation */}
                      <td
                        className={cn(
                          cellClass,
                          "hidden xl:table-cell"
                        )}
                      >
                        <span className="whitespace-nowrap text-white/80">
                          {formatCompensation(job)}
                        </span>
                      </td>

                      {/* Applicants */}
                      <td
                        className={cn(
                          cellClass,
                          "hidden lg:table-cell"
                        )}
                      >
                        <span className="inline-flex items-center gap-2 whitespace-nowrap text-white/80">
                          <Users
                            aria-hidden
                            className="size-4 text-white/40"
                          />
                          <span className="font-medium">
                            {job.applicants ?? 0}
                          </span>
                          <span className="text-white/45">Candidates</span>
                        </span>
                      </td>

                      {/* Status */}
                      <td className={cellClass}>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium capitalize",
                            statusStyles[status] ?? statusStyles.expired
                          )}
                        >
                          <span className="size-1.5 rounded-full bg-current" />
                          {status}
                        </span>
                      </td>

                      {/* Deadline */}
                      <td
                        className={cn(
                          cellClass,
                          "hidden xl:table-cell"
                        )}
                      >
                        <p className="whitespace-nowrap text-white/85">
                          {formatDeadline(job.deadline)}
                        </p>

                        <p className="mt-0.5 text-xs text-white/40">
                          {status === "expired"
                            ? "Closed"
                            : formatPosted(job)}
                        </p>
                      </td>

                      {/* Actions */}
                      <td
                        className={cn(
                          cellClass,
                          "pr-4 sm:pr-5"
                        )}
                      >
                        <JobActions job={job} />
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
