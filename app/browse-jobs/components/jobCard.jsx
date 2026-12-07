'use client'
import {
  Bookmark,
  Check,
  Clock,
  Flame,
  MapPin,
  Star,
  Wallet,
} from "lucide-react"
import { redirect } from 'next/navigation';
import React from 'react';

const BADGE_ICONS = {
  "Easy Apply": Check,
  Hybrid: MapPin,
  Senior: Star,
  "Hot Job": Flame,
}

const BADGE_TONES = {
  "Easy Apply": "green",
  "Hot Job": "orange",
}

const PILL_TONES = {
  default: "border-white/10 bg-white/[0.04] text-white/60",
  green: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  orange: "border-orange-400/30 bg-orange-400/10 text-orange-300",
}

function MetaPill({ icon: Icon, children, tone = "default", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${PILL_TONES[tone]} ${className}`}
    >
      {Icon ? <Icon aria-hidden className="size-3.5" /> : null}
      {children}
    </span>
  )
}


const JobCard = ({ job, salary }) => {
      const handleViewJob = (jobId) =>{
    redirect(`/browse-jobs/${jobId}`)
  }
    return (
          <article
                      key={job._id ?? job.title}
                      onClick={() => handleViewJob(job._id)}
                      className="rounded-2xl border border-white/[0.08] bg-[#111116] p-5"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#1A1A21] text-base font-semibold text-[#8B85FF]">
                          {(job.title ?? "J").charAt(0)}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h3 className="truncate text-base font-semibold text-white">
                                {job.title ?? "Untitled role"}
                              </h3>

                              <p className="mt-1 truncate text-sm text-white/45">
                                {job.companyName ?? "—"} ·{" "}
                                {job.location ?? "—"}
                                {job.isRemote ? " (Remote)" : ""}
                              </p>
                            </div>

                            <button
                              type="button"
                              aria-label={`Save ${job.title ?? "job"}`}
                              className="shrink-0 text-white/35 transition-colors hover:text-white"
                            >
                              <Bookmark className="size-5" />
                            </button>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-2">
                            {salary ? (
                              <MetaPill icon={Wallet}>{salary}</MetaPill>
                            ) : null}

                            {job.jobType ? (
                              <MetaPill icon={Clock} className="capitalize">
                                {job.jobType}
                              </MetaPill>
                            ) : null}

                            {(job.badges ?? []).map((badge) => (
                              <MetaPill
                                key={badge}
                                icon={BADGE_ICONS[badge]}
                                tone={BADGE_TONES[badge]}
                              >
                                {badge}
                              </MetaPill>
                            ))}
                          </div>
                        </div>
                      </div>
                    </article>
    );
};

export default JobCard;