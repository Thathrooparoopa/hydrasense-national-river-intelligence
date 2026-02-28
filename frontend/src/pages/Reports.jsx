import { useEffect, useState } from "react";
import axios from "axios";

const pulseStyle = `
@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(220,38,38,0.7); }
  70% { box-shadow: 0 0 0 15px rgba(220,38,38,0); }
  100% { box-shadow: 0 0 0 0 rgba(220,38,38,0); }
}
`;

function Reports() {

  const [data, setData] = useState(null);

  useEffect(() => {
    fetchControl();
  }, []);

  const fetchControl = async () => {
    const res = await axios.get("http://localhost:5000/api/control-summary");
    setData(res.data);
  };

  if (!data) return <p>Loading Control Center...</p>;

  const getColor = (level) => {
    if (level === "Stable") return "#16a34a";
    if (level === "Caution") return "#f59e0b";
    return "#dc2626";
  };

  return (
    <div>

      <style>{pulseStyle}</style>

      {/* NATIONAL STATUS BANNER */}
      <div style={{
        padding: "25px",
        borderRadius: "15px",
        background: getColor(data.nationalStatus),
        color: "white",
        fontSize: "22px",
        fontWeight: "700",
        marginBottom: "30px",
        animation: data.nationalStatus === "Emergency"
          ? "pulse 1.5s infinite"
          : "none"
      }}>
        🚨 National Status: {data.nationalStatus}
      </div>

      {/* PRIORITY PANEL */}
      <div style={styles.priorityCard}>
        <h3>⚠ Priority States Requiring Immediate Attention</h3>

        {data.states
          .sort((a, b) => b.avgRisk - a.avgRisk)
          .slice(0, 3)
          .map((state) => (
            <div key={state.state} style={styles.priorityItem}>
              <strong>{state.state}</strong>
              <span style={{ color: "#dc2626" }}>
                Risk: {state.avgRisk}
              </span>
            </div>
          ))}
      </div>

      {/* STATE CONTROL TABLE */}
      <div style={styles.tableCard}>
        <h2>State Monitoring Control Table</h2>

        <table style={{ width: "100%", marginTop: "20px" }}>
          <thead>
            <tr>
              <th>State</th>
              <th>Average Risk</th>
              <th>Alert Level</th>
              <th>Recommended Action</th>
            </tr>
          </thead>
          <tbody>
            {data.states.map((state) => (
              <tr key={state.state}>
                <td>{state.state}</td>
                <td>{state.avgRisk}</td>
                <td style={{ color: getColor(state.level) }}>
                  {state.level}
                </td>
                <td>
                  {state.level === "Emergency"
                    ? "Deploy Immediate Field Team"
                    : state.level === "Caution"
                    ? "Increase Monitoring"
                    : "Normal Surveillance"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* INCIDENT LOG */}
      <div style={styles.timelineCard}>
        <h3>🕒 Incident Log</h3>

        {data.states
          .filter(s => s.level === "Emergency")
          .map((state, index) => (
            <div key={index} style={styles.timelineItem}>
              <span>{new Date().toLocaleTimeString()}</span>
              <span>
                Emergency declared in {state.state}
              </span>
            </div>
          ))}
      </div>

      {/* ACTION BUTTONS */}
      <div style={styles.actionPanel}>
        <button style={styles.emergencyBtn}>
          🚨 Issue National Alert
        </button>

        <button style={styles.deployBtn}>
          🛰 Deploy Monitoring Units
        </button>

        <button style={styles.reportBtn}>
          📄 Generate Emergency Report
        </button>
      </div>

    </div>
  );
}

const styles = {
  priorityCard: {
    background: "#fff5f5",
    padding: "25px",
    borderRadius: "20px",
    marginBottom: "30px",
    borderLeft: "6px solid #dc2626"
  },

  priorityItem: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px"
  },

  tableCard: {
    background: "white",
    padding: "30px",
    borderRadius: "20px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.05)"
  },

  timelineCard: {
    marginTop: "30px",
    background: "white",
    padding: "25px",
    borderRadius: "20px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.05)"
  },

  timelineItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #e2e8f0"
  },

  actionPanel: {
    display: "flex",
    gap: "15px",
    marginTop: "25px"
  },

  emergencyBtn: {
    background: "#dc2626",
    color: "white",
    padding: "12px 20px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer"
  },

  deployBtn: {
    background: "#2563eb",
    color: "white",
    padding: "12px 20px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer"
  },

  reportBtn: {
    background: "#1e293b",
    color: "white",
    padding: "12px 20px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer"
  }
};

export default Reports;