function DoctorCard({ name, specialty, available }) {
    return (
      <div style={styles.card}>
        <h3>{name}</h3>
        <p><strong>Specialty:</strong> {specialty}</p>
        <p>
          <strong>Status:</strong>{" "}
          {available ? "Available" : "Not Available"}
        </p>
  
        <button disabled={!available} style={styles.button}>
          Book Appointment
        </button>
      </div>
    )
  }
  
  const styles = {
    card: {
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "16px",
      width: "250px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
    },
    button: {
      marginTop: "10px",
      padding: "8px 12px",
      backgroundColor: "#1976d2",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer"
    }
  }
  
  export default DoctorCard
  