import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [time, setTime] = useState("");
  const [riverData, setRiverData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ---------------------------------
  // LIVE CLOCK (updates every second)
  // ---------------------------------
  useEffect(() => {
    const clock = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(clock);
  }, []);

  // ---------------------------------
  // REAL-TIME FETCHING (every 3 sec)
  // ---------------------------------
  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/water-data");

        if (isMounted) {
          setRiverData(res.data);
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        setError("Backend not connected");
        setLoading(false);
      }
    };

    // Initial fetch
    fetchData();

    // Real-time polling every 3 seconds
    const interval = setInterval(fetchData, 3000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // ---------------------------------
  // DYNAMIC CALCULATIONS
  // ---------------------------------
  const totalRivers = riverData.length;

  const highRiskRivers = riverData.filter(
    (river) => river.risk > 70
  ).length;

  const avgRisk =
    totalRivers > 0
      ? Math.round(
          riverData.reduce((sum, river) => sum + river.risk, 0) /
            totalRivers
        )
      : 0;

  const activeDevices = totalRivers * 5;

  // ---------------------------------
  // UI
  // ---------------------------------
  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.headerContainer}>
        <div>
          <h1 style={styles.mainHeading}>
            🌊 Live River Monitoring Dashboard
          </h1>
          <p style={styles.subHeading}>
            Real-time AI-powered contamination detection across Indian river systems.
          </p>
        </div>

        <div style={styles.liveBadge}>
          ● LIVE
        </div>
      </div>

      {/* STATUS BAR */}
      <div style={styles.statusBar}>
        <span>🟢 System Status: Operational</span>
        <span>⏱ Last Updated: {time}</span>
      </div>

      {/* LOADING / ERROR */}
      {loading && <p style={{ marginTop: 20 }}>Connecting to AI Engine...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* STATS GRID */}
      {!loading && !error && (
        <div style={styles.grid}>
          <StatCard title="Rivers Monitored" value={totalRivers} color="#2563eb" />
          <StatCard title="High Risk Rivers" value={highRiskRivers} color="#dc2626" />
          <StatCard title="Active IoT Devices" value={activeDevices} color="#16a34a" />
          <StatCard title="Average Risk %" value={`${avgRisk}%`} color="#7c3aed" />
        </div>
      )}
    </div>
  );
}

// ---------------------------------
// STAT CARD COMPONENT
// ---------------------------------
function StatCard({ title, value, color }) {
  return (
    <div
      style={{
        ...styles.statCard,
        borderTop: `4px solid ${color}`,
        transition: "0.3s ease",
      }}
    >
      <h3 style={{ color: "#64748b" }}>{title}</h3>
      <p
        style={{
          fontSize: "28px",
          fontWeight: "700",
          marginTop: "10px",
          color: color,
        }}
      >
        {value}
      </p>
    </div>
  );
}

// ---------------------------------
// STYLES
// ---------------------------------
const styles = {
  container: {
    padding: "30px",
    fontFamily: "'Inter', sans-serif",
  },

  headerContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },

  mainHeading: {
    fontSize: "34px",
    fontWeight: "700",
    color: "#1e3a8a",
  },

  subHeading: {
    marginTop: "10px",
    fontSize: "16px",
    color: "#475569",
  },

  liveBadge: {
    backgroundColor: "#16a34a",
    color: "white",
    padding: "8px 16px",
    borderRadius: "20px",
    fontWeight: "600",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    animation: "pulse 1.5s infinite",
  },

  statusBar: {
    marginTop: "20px",
    padding: "12px 20px",
    background: "white",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
  },

  grid: {
    marginTop: "30px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },

  statCard: {
    background: "white",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  },
};

export default Dashboard;