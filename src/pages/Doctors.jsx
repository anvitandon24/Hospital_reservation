import { useEffect, useState } from "react"
import DoctorCard from "../components/DoctorCard"
import { fetchDoctors } from "../services/api"

function Doctors() {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchDoctors()
      .then(data => {
        setDoctors(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <p>Loading doctors...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <div style={{ padding: "20px" }}>
      <h1>Our Doctors</h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {doctors.map(doc => (
          <DoctorCard
            key={doc.id}
            name={doc.name}
            specialty={doc.specialty}
            available={doc.available}
          />
        ))}
      </div>
    </div>
  )
}

export default Doctors

  