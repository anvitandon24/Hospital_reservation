import { useEffect, useState } from "react"

function MyAppointments() {
  const [appointments, setAppointments] = useState([])

  useEffect(() => {
    fetch("http://127.0.0.1:8000/appointments")
      .then(res => res.json())
      .then(data => setAppointments(data))
  }, [])

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Appointments</h1>

      {appointments.length === 0 && <p>No appointments yet.</p>}

      {appointments.map((a, index) => (
        <div key={index} style={styles.card}>
          <p><strong>Patient:</strong> {a.patient_name}</p>
          <p><strong>Doctor:</strong> {a.doctor_name}</p>
          <p><strong>Date:</strong> {a.date}</p>
          <p><strong>Time:</strong> {a.time}</p>
        </div>
      ))}
    </div>
  )
}

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "12px",
    marginBottom: "10px",
    borderRadius: "6px"
  }
}

export default MyAppointments

  