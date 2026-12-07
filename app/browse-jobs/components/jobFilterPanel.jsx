'use client'
import { useRouter } from 'next/navigation';
import React from 'react';

const JOB_TYPES = [
  { label: "full-time", count: "1.2k", checked: true },
  { label: "part-time", count: "432" },
  { label: "internship", count: "156" },
  { label: "contract", count: "156" },
]

const JobFilterPanel = () => {  
    const router = useRouter()
    const handleChange = (e) =>{
        const params = new URLSearchParams(window.location.search)
        params.set(e.target.name,e.target.value)
            router.push(`/browse-jobs?${params.toString()}`)

    }
    return (
       <aside className="h-fit rounded-2xl border border-white/10 bg-[#0E0E13] p-5">
            <h2 className="text-lg font-semibold text-white">Filters</h2>

            <p className="mt-6 text-[11px] font-semibold tracking-[0.08em] text-white/40 uppercase">
              Job Type
            </p>

            <div className="mt-3 flex flex-col gap-3">
              {JOB_TYPES.map((type) => (
                <label
                  key={type.label}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-white/65"
                >
                  <input
                    type="radio"
                    name="jobType"
                    value={type.label}
                    onChange={handleChange}
                    defaultChecked={type.checked}
                    className="size-4 accent-[#5C53FE]"
                  />

                  <span className="flex-1">{type.label}</span>
                  <span className="text-xs text-white/35">{type.count}</span>
                </label>
              ))}
            </div>
          </aside>
    );
};

export default JobFilterPanel;