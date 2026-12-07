'use client'
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react';

const JobSearchBar =  () => {
    const router =  useRouter()
    
        const handleSearch = (e) =>{
            e.preventDefault()
            const formData = new FormData(e.target)
            const data = Object.fromEntries(formData.entries())
            const searchQuery = data.searchField
            const params = new URLSearchParams()
            params.set('search', searchQuery)
            router.push(`/browse-jobs?${params.toString()}`)
            router.refresh()
        }
    return (
        <form onSubmit={handleSearch}>
        <div className="mb-8 flex flex-col gap-2 rounded-2xl border border-white/10 bg-[#0E0E13] p-2 sm:flex-row sm:items-center">
          <label className="flex flex-1 items-center gap-3 px-3 py-2">
            <Search aria-hidden className="size-4 shrink-0 text-white/35" />
            <Input
                    name="searchField"
                    aria-label="Search jobs"
                    placeholder="Search by job title, keywords..."
                    className="surface-field h-12 w-full pr-3 pl-10 text-sm text-[#EDEDEF] placeholder:text-[#A0A0AB]"
                />
          </label>

          <button
            type="submit"
            className="h-10 shrink-0 rounded-lg bg-white px-6 text-sm font-semibold text-black transition-colors hover:bg-white/90"
          >
            Search Jobs
          </button>
        </div>
        </form>
    );
};

export default JobSearchBar;