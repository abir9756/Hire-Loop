const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

export const applyForJob = async (applicationData) => {
  const res = await fetch(`${BASE_URL}/applications`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(applicationData),
  })

  if (!res.ok) {
    const message = await res.text().catch(() => "")
    throw new Error(message || `Failed to submit application (${res.status})`)
  }

  return res.json()
}

export const getApplications = async (params = {}) => {
  const query = new URLSearchParams()

  if (params.userId) query.set("userId", params.userId)
  if (params.email) query.set("email", params.email)
  if (params.jobId) query.set("jobId", params.jobId)
  if (params.status) query.set("status", params.status)
  if (params.archived !== undefined) {
    query.set("archived", String(Boolean(params.archived)))
  }

  const queryString = query.toString()
  const url = queryString
    ? `${BASE_URL}/applications?${queryString}`
    : `${BASE_URL}/applications`

  const res = await fetch(url, { cache: "no-store" })

  if (!res.ok) {
    throw new Error(`Failed to load applications (${res.status})`)
  }

  return res.json()
}

export const getApplicationCount = async(query='') =>{
  const res = await fetch(`${BASE_URL}/applications/count?${query}`)
  return res.json() 
}

export const updateApplication = async (applicationId, data) => {
  const res = await fetch(`${BASE_URL}/applications/${applicationId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    const message = await res.text().catch(() => "")
    throw new Error(message || `Failed to update application (${res.status})`)
  }

  return res.json()
}
