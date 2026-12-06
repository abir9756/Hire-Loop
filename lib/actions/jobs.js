const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

const request = async (path, options) => {
  const res = await fetch(`${BASE_URL}${path}`, options)

  if (!res.ok) {
    const message = await res.text().catch(() => "")
    throw new Error(message || `Request failed (${res.status})`)
  }

  if (res.status === 204) {
    return {}
  }

  return res.json().catch(() => ({}))
}

export const createJob = (data) =>
  request("/jobs", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  })

export const updateJob = async (jobId, data) =>{
 {const res = await fetch(`${BASE_URL}/jobs/${jobId}`, {
    method: "PUT",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  })  
 }}
export const deleteJob = async (jobId) =>{
    const res = await fetch(`${BASE_URL}/jobs/${jobId}`, {
      method: "DELETE",
    })
 return res.json()
}

