function Contact() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>📞 Contact Hospital</h1>
        <p style={styles.text}>
          We’re here to help you 24/7. Reach out to us anytime.
        </p>

        <div style={styles.info}>
          <p><strong>📍 Address:</strong> City Care Hospital, New Delhi</p>
          <p><strong>📞 Phone:</strong> +91 98765 43210</p>
          <p><strong>📧 Email:</strong> support@citycarehospital.com</p>
        </div>

        <button style={styles.button}>Call Now</button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #e0f7fa, #ffffff)",
    padding: "20px",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "16px",
    maxWidth: "420px",
    width: "100%",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: {
    marginBottom: "10px",
    color: "#00796b",
  },
  text: {
    color: "#555",
    marginBottom: "20px",
  },
  info: {
    textAlign: "left",
    marginBottom: "20px",
    color: "#333",
    lineHeight: "1.8",
  },
  button: {
    background: "#00796b",
    color: "#fff",
    border: "none",
    padding: "12px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
}

export default Contact
