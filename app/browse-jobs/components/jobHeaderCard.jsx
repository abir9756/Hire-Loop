"use client"
import { applyForJob, getApplicationCount } from "@/lib/actions/application"
import { authClient } from "@/lib/auth-client"
import { BadgeCheck, Bookmark } from "lucide-react"
import { useRouter } from "next/navigation"
import React from "react"

const cardClass = "rounded-2xl border border-white/[0.08] bg-[#111116]"
const JobHeaderCard = ({ job }) => {
  const router = useRouter()
  const { data: session } = authClient.useSession()
  const user = session?.user
  const [isApplying, setIsApplying] = React.useState(false)

  const handleApplyNow = async () => {
    if (!user) {
      router.push(`/signIn?redirect=/browse-jobs/${job._id}`)
      return
    } else if (user.role === "seeker") {
      setIsApplying(true)
      //number of applications for this user and job
      const countResult = await getApplicationCount(
        `userId=${user.id}`
      )
      console.log("countResult", countResult)
      if (countResult.count >= 5) {
        //redirect to payment page
        router.push("/payment")
        return
      } else {
        const applicationData = {
          jobId: job._id,
          userId: user.id,
          email: user.email,
          applicantName: user.name ?? "",
          jobTitle: job.title,
          companyName: job.companyName,
          jobType: job.jobType ?? "",
          category: job.category ?? "",
          location: job.location ?? "",
          isRemote: Boolean(job.isRemote),
          minSalary: job.minSalary ?? null,
          maxSalary: job.maxSalary ?? null,
          salaryFrequency: job.salaryFrequency ?? "",
          status: "Applied",
          archived: false,
          appliedAt: new Date().toISOString(),
        }

        try {
          const response = await applyForJob(applicationData)

          if (response.insertedId) {
            router.push(`/dashboard/seeker/applications`)
          }
          console.log("application response", response)
        } catch (error) {
          console.error("could not submit application", error)
        } finally {
          setIsApplying(false)
        }
      }
    } else {
      console.log("user is not a seeker")
    }
  }
  return (
    <section className={`${cardClass} p-5 sm:p-6`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#1A1A21] text-xl font-semibold text-[#8B85FF]">
            {(job.companyName ?? job.title ?? "J").charAt(0)}
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-2xl font-semibold text-white">
              {job.title ?? "Untitled role"}
            </h1>

            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/50">
              <span className="truncate">{job.companyName ?? "—"}</span>
              <span aria-hidden>·</span>
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <BadgeCheck aria-hidden className="size-4" />
                Verified Employer
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Save job"
            className="flex size-10 items-center justify-center rounded-lg border border-white/10 text-white/60 transition-colors hover:bg-white/5 hover:text-white"
          >
            <Bookmark aria-hidden className="size-5" />
          </button>

          <button
            type="button"
            onClick={handleApplyNow}
            disabled={isApplying}
            className="h-10 rounded-lg bg-white px-5 text-sm font-semibold text-black transition-colors hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isApplying ? "Applying…" : "Apply Now"}
          </button>
        </div>
      </div>
    </section>
  )
}

export default JobHeaderCard
