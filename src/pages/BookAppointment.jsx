import AppointmentForm from "../components/AppointmentForm"

function BookAppointment() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Book Appointment</h1>
      <AppointmentForm doctorName="Dr. Ananya Sharma" />
    </div>
  )
}

export default BookAppointment
  