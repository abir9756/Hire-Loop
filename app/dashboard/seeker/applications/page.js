"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { formatDistanceToNowStrict } from "date-fns"
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  FlaskConical,
  Loader2,
  Megaphone,
  Palette,
  Search,
  Server,
} from "lucide-react"

import { getApplications } from "@/lib/actions/application"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

const PAGE_SIZE = 5

const TABS = [
  { id: "active", label: "Active" },
  { id: "archived", label: "Archived" },
]

const CATEGORY_VISUALS = {
  "Engineering & Tech": {
    icon: Code2,
    className: "from-sky-500/25 to-sky-500/5 text-sky-300 ring-sky-400/20",
  },
  Design: {
    icon: Palette,
    className:
      "from-orange-500/25 to-orange-500/5 text-orange-300 ring-orange-400/20",
  },
  Infrastructure: {
    icon: Server,
    className: "from-cyan-500/25 to-cyan-500/5 text-cyan-300 ring-cyan-400/20",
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

const STATUS_STYLES = {
  applied: {
    label: "Applied",
    className: "border-white/10 bg-white/[0.06] text-white/60",
  },
  review: {
    label: "Review",
    className: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  },
  shortlisted: {
    label: "Shortlisted",
    className: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  },
  interview: {
    label: "Interview",
    className: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  },
  offered: {
    label: "Offered",
    className: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  },
  rejected: {
    label: "Rejected",
    className: "border-red-400/30 bg-red-400/10 text-red-300",
  },
}

const headingClass =
  "px-4 py-4 text-left text-[11px] font-semibold tracking-[0.08em] whitespace-nowrap text-white/40 uppercase"

const cellClass = "px-4 py-4 align-middle"

const paginationButtonClass =
  "flex size-9 items-center justify-center rounded-lg border border-white/10 text-sm text-white/50 transition-colors hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"

const normalizeStatus = (status) =>
  String(status ?? "applied")
    .trim()
    .toLowerCase()

const getStatusStyle = (status) =>
  STATUS_STYLES[normalizeStatus(status)] ?? STATUS_STYLES.applied

const getVisual = (category) =>
  CATEGORY_VISUALS[category] ?? {
    icon: Briefcase,
    className: "from-white/15 to-white/5 text-white/70 ring-white/10",
  }

const capitalize = (value) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : ""

const formatApplied = (value) => {
  if (!value) {
    return "—"
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return "—"
  }

  return formatDistanceToNowStrict(date, { addSuffix: true })
}

const formatJobMeta = (application) => {
  const parts = []

  if (application.jobType) {
    parts.push(capitalize(application.jobType))
  }

  parts.push(application.isRemote ? "Remote" : "On-site")

  return parts.join(" • ")
}

const getPageNumbers = (currentPage, totalPages) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pages = [1]
  const start = Math.max(2, currentPage - 1)
  const end = Math.min(totalPages - 1, currentPage + 1)

  if (start > 2) {
    pages.push("...")
  }

  for (let page = start; page <= end; page += 1) {
    pages.push(page)
  }

  if (end < totalPages - 1) {
    pages.push("...")
  }

  pages.push(totalPages)

  return pages
}

export default function SeekerApplicationsPage() {
  const { data: session, isPending } = authClient.useSession()
  const user = session?.user

  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [tab, setTab] = useState("active")
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")

  useEffect(() => {
    if (isPending || !user?.id) {
      return
    }

    let cancelled = false

    getApplications({ userId: user.id })
      .then((data) => {
        if (!cancelled) {
          setApplications(Array.isArray(data) ? data : [])
          setError("")
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load your applications."
          )
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [isPending, user?.id])

  const tabApplications = useMemo(
    () =>
      applications.filter((application) =>
        tab === "archived"
          ? application.archived === true
          : application.archived !== true
      ),
    [applications, tab]
  )

  const filteredApplications = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) {
      return tabApplications
    }

    return tabApplications.filter((application) =>
      [application.jobTitle, application.companyName, application.status].some(
        (value) =>
          String(value ?? "")
            .toLowerCase()
            .includes(query)
      )
    )
  }, [tabApplications, search])

  const stats = useMemo(() => {
    const total = tabApplications.length
    const countStatus = (status) =>
      tabApplications.filter(
        (application) => normalizeStatus(application.status) === status
      ).length
    const offered = countStatus("offered")

    return {
      total,
      shortlisted: countStatus("shortlisted"),
      interviews: countStatus("interview"),
      successRate: total ? Math.round((offered / total) * 100) : 0,
    }
  }, [tabApplications])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredApplications.length / PAGE_SIZE)
  )
  const showLoading = isPending || (loading && Boolean(user?.id))
  const currentPage = Math.min(page, totalPages)
  const visibleApplications = filteredApplications.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )
  const rangeStart = filteredApplications.length
    ? (currentPage - 1) * PAGE_SIZE + 1
    : 0
  const rangeEnd = Math.min(
    currentPage * PAGE_SIZE,
    filteredApplications.length
  )

  return (
    <div className="mx-auto min-h-svh w-full max-w-6xl bg-[#050508] px-4 py-8 sm:px-6 lg:px-8">
      {/* Search */}
      <div className="mb-8">
        <div className="relative w-full max-w-sm">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/35"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
            placeholder="Search applications..."
            aria-label="Search applications"
            className="h-10 w-full rounded-xl border border-white/[0.08] bg-[#0C0C11] pr-4 pl-10 text-sm text-white placeholder:text-white/35 focus:border-white/20 focus:outline-none"
          />
        </div>
      </div>

      {/* Page heading + actions */}
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-heading text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-white">
            My Applications
          </h1>

          <p className="text-sm text-white/55">
            Track your job applications and interview progress in real-time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-white/[0.08] bg-[#0C0C11] p-1">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id)
                  setPage(1)
                }}
                aria-pressed={tab === item.id}
                className={cn(
                  "rounded-lg px-4 py-1.5 text-sm font-medium transition-colors",
                  tab === item.id
                    ? "border border-white/10 bg-white/[0.07] text-white"
                    : "border border-transparent text-white/45 hover:text-white/75"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-black transition-colors hover:bg-white/90"
          >
            <Download aria-hidden className="size-4" />
            Export PDF
          </button>
        </div>
      </header>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0C0C11] p-5">
          <p className="text-sm text-white/55">Total Applied</p>
          <p className="mt-3 text-[28px] leading-none font-semibold text-white">
            {stats.total}
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#0C0C11] p-5">
          <p className="text-sm text-white/55">Shortlisted</p>
          <p className="mt-3 text-[28px] leading-none font-semibold text-[#F5A623]">
            {stats.shortlisted}
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#0C0C11] p-5">
          <p className="text-sm text-white/55">Interviews</p>
          <p className="mt-3 text-[28px] leading-none font-semibold text-[#F5A623]">
            {stats.interviews}
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#0C0C11] p-5">
          <p className="text-sm text-white/55">Success Rate</p>
          <p className="mt-3 text-[28px] leading-none font-semibold text-emerald-400">
            {stats.successRate}%
          </p>
        </div>
      </div>

      {/* Applications table */}
      <section className="mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0C0C11] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.07]">
                <th scope="col" className={cn(headingClass, "pl-5")}>
                  Job Title
                </th>

                <th
                  scope="col"
                  className={cn(headingClass, "hidden sm:table-cell")}
                >
                  Company
                </th>

                <th
                  scope="col"
                  className={cn(headingClass, "hidden md:table-cell")}
                >
                  Applied
                </th>

                <th scope="col" className={headingClass}>
                  Status
                </th>

                <th scope="col" className={cn(headingClass, "pr-5 text-right")}>
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {showLoading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-14 text-center text-sm text-white/45"
                  >
                    <Loader2
                      aria-hidden
                      className="mx-auto size-5 animate-spin text-white/45"
                    />
                    <span className="sr-only">Loading applications</span>
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-14 text-center text-sm text-red-300/80"
                  >
                    {error}
                  </td>
                </tr>
              ) : !user ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-14 text-center text-sm text-white/45"
                  >
                    Please{" "}
                    <Link
                      href="/signIn?redirect=/dashboard/seeker/applications"
                      className="text-white underline underline-offset-4"
                    >
                      sign in
                    </Link>{" "}
                    to view your applications.
                  </td>
                </tr>
              ) : visibleApplications.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-14 text-center text-sm text-white/45"
                  >
                    {search
                      ? "No applications match your search."
                      : tab === "archived"
                        ? "You have no archived applications."
                        : "You have not applied to any jobs yet."}{" "}
                    {!search && tab === "active" ? (
                      <Link
                        href="/browse-jobs"
                        className="text-white underline underline-offset-4"
                      >
                        Browse jobs
                      </Link>
                    ) : null}
                  </td>
                </tr>
              ) : (
                visibleApplications.map((application) => {
                  const statusStyle = getStatusStyle(application.status)
                  const visual = getVisual(application.category)
                  const Icon = visual.icon

                  return (
                    <tr
                      key={
                        application._id ??
                        `${application.jobId}-${application.appliedAt}`
                      }
                      className="border-b border-white/[0.06] transition-colors last:border-b-0 hover:bg-white/[0.02]"
                    >
                      <td className={cn(cellClass, "pl-5")}>
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden
                            className={cn(
                              "flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ring-1 ring-inset",
                              visual.className
                            )}
                          >
                            <Icon className="size-[18px]" />
                          </span>

                          <div className="min-w-0">
                            <p className="max-w-[180px] truncate font-medium text-[#EDEDEF] sm:max-w-[260px] xl:max-w-[300px]">
                              {application.jobTitle ?? "Untitled role"}
                            </p>

                            <p className="max-w-[180px] truncate text-xs text-white/45 sm:max-w-[260px] xl:max-w-[300px]">
                              {formatJobMeta(application)}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td
                        className={cn(
                          cellClass,
                          "hidden text-white/80 sm:table-cell"
                        )}
                      >
                        <span className="block max-w-[200px] truncate">
                          {application.companyName ?? "—"}
                        </span>
                      </td>

                      <td
                        className={cn(
                          cellClass,
                          "hidden whitespace-nowrap text-white/60 md:table-cell"
                        )}
                      >
                        {formatApplied(application.appliedAt)}
                      </td>

                      <td className={cellClass}>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
                            statusStyle.className
                          )}
                        >
                          <span className="size-1.5 rounded-full bg-current" />
                          {statusStyle.label}
                        </span>
                      </td>

                      <td className={cn(cellClass, "pr-5 text-right")}>
                        {application.jobId ? (
                          <Link
                            href={`/browse-jobs/${application.jobId}`}
                            className="text-sm text-white/60 transition-colors hover:text-white"
                          >
                            Details
                          </Link>
                        ) : (
                          <span className="text-sm text-white/25">Details</span>
                        )}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer / pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] px-5 py-4">
          <p className="text-xs text-white/50">
            Showing {rangeStart}-{rangeEnd} of {filteredApplications.length}{" "}
            applications
          </p>

          {totalPages > 1 ? (
            <nav aria-label="Pagination" className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className={paginationButtonClass}
              >
                <ChevronLeft aria-hidden className="size-4" />
              </button>

              {getPageNumbers(currentPage, totalPages).map(
                (pageNumber, index) =>
                  pageNumber === "..." ? (
                    <span
                      key={`ellipsis-${index}`}
                      className="px-1 text-sm text-white/30"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={pageNumber}
                      type="button"
                      onClick={() => setPage(pageNumber)}
                      aria-current={
                        pageNumber === currentPage ? "page" : undefined
                      }
                      className={
                        pageNumber === currentPage
                          ? "flex size-9 items-center justify-center rounded-lg bg-white text-sm font-semibold text-black"
                          : paginationButtonClass
                      }
                    >
                      {pageNumber}
                    </button>
                  )
              )}

              <button
                type="button"
                onClick={() =>
                  setPage((current) => Math.min(totalPages, current + 1))
                }
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className={paginationButtonClass}
              >
                <ChevronRight aria-hidden className="size-4" />
              </button>
            </nav>
          ) : null}
        </div>
      </section>
    </div>
  )
}
