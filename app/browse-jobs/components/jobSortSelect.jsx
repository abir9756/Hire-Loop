"use client"

import { useRouter } from "next/navigation"

const SORT_OPTIONS = [
  { value: "recent", label: "Most Recent" },
  { value: "oldest", label: "Oldest" },
  { value: "salary", label: "Salary" },
]

export default function JobSortSelect({ value = "recent" }) {
  const router = useRouter()

  const handleChange = (event) => {
    const params = new URLSearchParams(window.location.search)
    params.set("sort", event.target.value)
    params.delete("page")
    router.push(`/browse-jobs?${params.toString()}`)
  }

  return (
    <select
      value={value}
      onChange={handleChange}
      aria-label="Sort jobs"
      className="rounded-lg border border-white/10 bg-[#111116] px-3 py-2 text-xs text-white/70 outline-none"
    >
      {SORT_OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
