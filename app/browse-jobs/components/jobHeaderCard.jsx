'use client'
import { applyForJob } from '@/lib/actions/application';
import { authClient } from '@/lib/auth-client';
import { BadgeCheck, Bookmark } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react';

const cardClass = "rounded-2xl border border-white/[0.08] bg-[#111116]"
const JobHeaderCard = ({job}) => {
    const router = useRouter()
    const {data: session} = authClient.useSession()
    const user = session?.user
    
      const handleApplyNow = async () => {
        if(!user){
            router.push(`/signIn?redirect=/browse-jobs/${job._id}`)
            return
        }
        else if(user.role === "seeker"){
          //save the application data to the database and only send jobId and userId or email address for the application to the backend
            console.log("save the job")
            const applicationData = {
            jobId: job._id, 
            userId: user.id,
            email: user.email,
            jobTitle: job.title,
            companyName: job.companyName,
        }
        const response = await applyForJob(applicationData)
        if(response.insertedId){
            console.log("application submitted successfully")
            router.push(`/browse-jobs`)
        }

      }
        else{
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
                className="h-10 rounded-lg bg-white px-5 text-sm font-semibold text-black transition-colors hover:bg-white/90"
              >
                Apply Now
              </button>
            </div>
          </div>
        </section>
    );
}

export default JobHeaderCard;