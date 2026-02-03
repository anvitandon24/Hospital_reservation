function Home() {
  return (
    <div style={styles.page}>
      <div style={styles.content}>
        <h1 style={styles.title}>🏥 City Hospital</h1>
        <p style={styles.subtitle}>Your health, our priority.</p>

        <p style={styles.text}>
          Advanced healthcare with experienced doctors, modern facilities,
          and compassionate patient care — all under one roof.
        </p>

        <div style={styles.actions}>
          <button style={styles.primaryBtn}>Book Appointment</button>
          <button style={styles.secondaryBtn}>Emergency Care</button>
        </div>
      </div>

      <div style={styles.images}>
        <img
          src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3"
          alt="Hospital"
          style={styles.image}
        />
        <img
          src="https://www.mua.edu/uploads/sites/10/2023/02/istock-482499394.webp?w=1536"
          alt="Doctors"
          style={styles.image}
        />
      </div>
    </div>
  )
}

const styles = {
  page: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "60px 40px",
    display: "grid",
    gridTemplateColumns: "1.2fr 1fr",
    gap: "40px",
    alignItems: "center",
  },
  content: {
    animation: "fadeIn 1s ease-in",
  },
  title: {
    fontSize: "44px",
    color: "#0d47a1",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "22px",
    color: "#555",
    marginBottom: "20px",
  },
  text: {
    fontSize: "18px",
    lineHeight: "1.7",
    color: "#444",
    marginBottom: "30px",
    maxWidth: "520px",
  },
  actions: {
    display: "flex",
    gap: "16px",
  },
  primaryBtn: {
    background: "#0d47a1",
    color: "#fff",
    border: "none",
    padding: "14px 26px",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
    transition: "0.3s",
  },
  secondaryBtn: {
    background: "#e3f2fd",
    color: "#0d47a1",
    border: "1px solid #0d47a1",
    padding: "14px 26px",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
  images: {
    display: "grid",
    gridTemplateRows: "1fr 1fr",
    gap: "20px",
  },
  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    transition: "transform 0.3s",
  },
}

export default Home

