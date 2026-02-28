import axios from "axios";
import { useState } from "react";

function Admin() {
  const [status, setStatus] = useState("");

  const forceEmergency = async () => {
    await axios.post("http://localhost:5000/api/force-emergency");
    setStatus("🚨 National Emergency Activated");
  };

  const resetSystem = async () => {
    await axios.post("http://localhost:5000/api/reset-system");
    setStatus("✅ System Reset Successfully");
  };

  const refreshData = async () => {
    await axios.post("http://localhost:5000/api/refresh-data");
    setStatus("🔄 Monitoring Refreshed");
  };

  return (
    <div>
      <h1 style={{ marginBottom: "30px" }}>⚙ Admin Control Center</h1>

      <div style={styles.card}>
        <h3>System Controls</h3>

        <div style={styles.btnContainer}>
          <button style={styles.danger} onClick={forceEmergency}>
            🚨 Force Emergency Mode
          </button>

          <button style={styles.primary} onClick={refreshData}>
            🔄 Refresh Monitoring
          </button>

          <button style={styles.secondary} onClick={resetSystem}>
            ♻ Reset System
          </button>
        </div>

        {status && <p style={{ marginTop: "20px" }}>{status}</p>}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)"
  },
  btnContainer: {
    display: "flex",
    gap: "20px",
    marginTop: "20px"
  },
  primary: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "white",
    cursor: "pointer"
  },
  secondary: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#059669",
    color: "white",
    cursor: "pointer"
  },
  danger: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#dc2626",
    color: "white",
    cursor: "pointer"
  }
};

export default Admin;