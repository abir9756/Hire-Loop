import Link from "next/link"
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  MapPin,
  Star,
  Wallet,
} from "lucide-react"

import { SiteHeader } from "@/components/site-header"
import { getJobs } from "@/lib/api/jobs"
import JobSearchBar from "./components/jobSearchBar"
import JobFilterPanel from "./components/jobFilterPanel"
import JobSortSelect from "./components/jobSortSelect"

import JobCard from "./components/jobCard"

const PAGE_SIZE = 4
const SORT_VALUES = ["recent", "oldest", "salary"]



const paginationButtonClass =
  "flex size-9 items-center justify-center rounded-lg border border-white/10 text-sm text-white/50 transition-colors hover:bg-white/5"

const formatSalary = (job) => {
  if (job.minSalary == null || job.maxSalary == null) {
    return null
  }

  const compact = (value) =>
    value >= 1000 ? `€${Math.round(value / 1000)}k` : `€${value}`

  return `${compact(job.minSalary)} – ${compact(job.maxSalary)}`
}

const getJobTime = (job) => {
  if (job.createdAt) {
    const time = new Date(job.createdAt).getTime()
    if (!Number.isNaN(time)) {
      return time
    }
  }

  // Fall back to the timestamp embedded in a MongoDB ObjectId.
  if (typeof job._id === "string" && /^[a-f0-9]{24}$/i.test(job._id)) {
    return parseInt(job._id.slice(0, 8), 16) * 1000
  }

  return 0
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



export default async function BrowseJobsPage({ searchParams }) {
  const search = await searchParams
  const urlSearch = new URLSearchParams(search)

  // Only send search/filter params to the API; sort and pagination are handled here.
  const backendParams = new URLSearchParams(urlSearch)
  backendParams.delete("sort")
  backendParams.delete("page")
  const query = backendParams.toString()
     const jobs = await getJobs(query)
  
  const sortParam = urlSearch.get("sort")
  const sort = SORT_VALUES.includes(sortParam) ? sortParam : "recent"

  const sortedJobs = [...jobs]

  if (sort === "salary") {
    sortedJobs.sort(
      (a, b) => Number(b.maxSalary ?? 0) - Number(a.maxSalary ?? 0)
    )
  } else {
    const direction = sort === "oldest" ? 1 : -1
    sortedJobs.sort((a, b) => (getJobTime(a) - getJobTime(b)) * direction)
  }

  const requestedPage = Number(urlSearch.get("page") ?? 1)
  const totalPages = Math.max(1, Math.ceil(sortedJobs.length / PAGE_SIZE))
  const currentPage = Math.min(
    Math.max(Number.isFinite(requestedPage) ? Math.floor(requestedPage) : 1, 1),
    totalPages
  )
  const visibleJobs = sortedJobs.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )
  const pageNumbers = getPageNumbers(currentPage, totalPages)

  const createPageHref = (page) => {
    const params = new URLSearchParams(urlSearch)

    if (page <= 1) {
      params.delete("page")
    } else {
      params.set("page", String(page))
    }

    const queryString = params.toString()
    return queryString ? `/browse-jobs?${queryString}` : "/browse-jobs"
  }


  return (
    <div className="min-h-svh bg-[#050508] text-white">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl px-4 pt-24 pb-16 sm:px-6 lg:px-8">
        <JobSearchBar />

        <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
          <JobFilterPanel />

          <section>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-white">
                Found {jobs.length.toLocaleString()} Professional Jobs
              </h2>

              <div className="flex items-center gap-2">
                <span className="text-xs text-white/40">Sort by</span>
                <JobSortSelect value={sort} />
              </div>
            </div>

            {visibleJobs.length === 0 ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#111116] p-10 text-center text-sm text-white/45">
                No jobs found.
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {visibleJobs.map((job) => {
                  const salary = formatSalary(job)

                  return (
                  <JobCard key={job._id ?? job.title} job={job} salary={salary} />
                  )
                })}
              </div>
            )}

            {/* Pagination */}
            <nav
              aria-label="Pagination"
              className="mt-8 flex flex-wrap items-center justify-center gap-2"
            >
              {currentPage > 1 ? (
                <Link
                  href={createPageHref(currentPage - 1)}
                  aria-label="Previous page"
                  className={paginationButtonClass}
                >
                  <ChevronLeft aria-hidden className="size-4" />
                </Link>
              ) : (
                <span
                  aria-hidden
                  className={`${paginationButtonClass} cursor-not-allowed opacity-40`}
                >
                  <ChevronLeft className="size-4" />
                </span>
              )}

              {pageNumbers.map((page, index) =>
                page === "..." ? (
                  <span
                    key={`ellipsis-${index}`}
                    className="px-1 text-sm text-white/30"
                  >
                    …
                  </span>
                ) : (
                  <Link
                    key={page}
                    href={createPageHref(page)}
                    aria-current={page === currentPage ? "page" : undefined}
                    className={
                      page === currentPage
                        ? "flex size-9 items-center justify-center rounded-lg bg-white text-sm font-semibold text-black"
                        : paginationButtonClass
                    }
                  >
                    {page}
                  </Link>
                )
              )}

              {currentPage < totalPages ? (
                <Link
                  href={createPageHref(currentPage + 1)}
                  aria-label="Next page"
                  className={paginationButtonClass}
                >
                  <ChevronRight aria-hidden className="size-4" />
                </Link>
              ) : (
                <span
                  aria-hidden
                  className={`${paginationButtonClass} cursor-not-allowed opacity-40`}
                >
                  <ChevronRight className="size-4" />
                </span>
              )}
            </nav>
          </section>
        </div>
      </main>
    </div>
  )
}
