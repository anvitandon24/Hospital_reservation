import { useState } from "react"

function AppointmentForm({ doctorName, onSuccess }) {
  const [patientName, setPatientName] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()

    await fetch("http://127.0.0.1:8000/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        patient_name: patientName,
        doctor_name: doctorName,
        date,
        time
      })
    })

    onSuccess()   // 🔹 notify parent
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Book Appointment with {doctorName}</h2>

      <input
        placeholder="Patient Name"
        value={patientName}
        onChange={e => setPatientName(e.target.value)}
        required
      />

      <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
      <input type="time" value={time} onChange={e => setTime(e.target.value)} required />

      <button type="submit">Book</button>
    </form>
  )
}

export default AppointmentForm
