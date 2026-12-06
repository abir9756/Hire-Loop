import { getJobs } from '@/lib/api/jobs';
import React from 'react';

const BrowseJobsPage = async({ searchParams }) => {
    const search = await searchParams
    const urlSearch = new URLSearchParams(search);
    const query = urlSearch.toString()  
    const jobs = await getJobs(query)
    console.log(query)
    return (
        <div>
            <h2>Browse Jobs</h2>
            <ul>
                {jobs.map((job)=>(
                    <li key={job._id}>{job.companyName}</li>
                ))}
            </ul>
        </div>
    );
};

export default BrowseJobsPage;