const API_BASE = "http://127.0.0.1:8000"

export async function fetchDoctors() {
  const response = await fetch(`${API_BASE}/doctors`)
  if (!response.ok) {
    throw new Error("Failed to fetch doctors")
  }
  return response.json()
}
