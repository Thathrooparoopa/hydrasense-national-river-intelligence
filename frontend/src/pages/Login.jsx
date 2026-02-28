import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [role, setRole] = useState("admin");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login(role);
    navigate("/");
  };

  return (
    <div style={styles.container}>
      
      {/* Background Overlay Content */}
      <div style={styles.overlay}>

        {/* Branding Section */}
        <div style={styles.brandSection}>
          <h1 style={styles.brand}>HydraSense</h1>
          <p style={styles.tagline}>
            National Water Intelligence & Risk Monitoring System
          </p>
        </div>

        {/* Login Card */}
        <div style={styles.card}>
          <h2 style={styles.title}>Secure Login</h2>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={styles.select}
          >
            <option value="admin">Admin</option>
            <option value="analyst">Analyst</option>
          </select>

          <button onClick={handleLogin} style={styles.button}>
            Login
          </button>
        </div>

      </div>
    </div>
  );
}
const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop')", // river image
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    fontFamily: "'Inter', sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  overlay: {
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(to right, rgba(2,6,23,0.85), rgba(3,105,161,0.75))",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
    textAlign: "center",
    color: "white",
  },

  brandSection: {
    marginBottom: "50px",
    maxWidth: "700px",
  },

  brand: {
    fontSize: "64px",
    fontWeight: "800",
    marginBottom: "20px",
    letterSpacing: "1px",
    textShadow: "0 4px 20px rgba(0,0,0,0.6)",
  },

  tagline: {
    fontSize: "20px",
    opacity: 0.95,
    lineHeight: 1.6,
    textShadow: "0 2px 10px rgba(0,0,0,0.5)",
  },

  card: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(15px)",
    padding: "45px",
    borderRadius: "20px",
    width: "360px",
    boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
  },

  title: {
    fontSize: "22px",
    marginBottom: "25px",
    fontWeight: "600",
    color: "#ffffff",
  },

  select: {
    width: "100%",
    padding: "14px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.4)",
    fontSize: "14px",
    background: "rgba(255,255,255,0.2)",
    color: "white",
    outline: "none",
  },

  button: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #0284c7, #0369a1)",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s ease",
  },
};

export default Login;