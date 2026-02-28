import { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

function AnalyticsPage() {

  const [summary, setSummary] = useState(null);

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    const res = await axios.get("http://localhost:5000/api/analytics-summary");
    setSummary(res.data);
  };

  if (!summary) return <p>Loading Analytics...</p>;

  const chartData = {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    datasets: [{
      label: "7-Day National Risk Trend",
      data: summary.historical,
      borderColor: "#2563eb",
      backgroundColor: "rgba(37,99,235,0.15)",
      tension: 0.4,
      fill: true
    }]
  };

  return (
    <div>

      <h1 style={styles.title}>Executive Intelligence Analytics</h1>
      <p style={styles.subtitle}>
        AI-powered national contamination performance metrics
      </p>

      {/* ================= KPI STRIP ================= */}
      <div style={styles.kpiGrid}>
        <KPI title="National Risk Index" value={summary.avgRisk} />
        <KPI title="High Risk Rivers" value={summary.highRiskCount} />
        <KPI title="Volatility Index" value={summary.volatility} />
        <KPI title="Executive Grade" value={summary.grade} highlight />
      </div>

      {/* ================= TREND CHART ================= */}
      <div style={styles.card}>
        <h3>7-Day National Risk Trend</h3>
        <Line data={chartData} />
      </div>

      {/* ================= AI EXPLANATION ================= */}
      <div style={styles.aiBox}>
        <h3>AI Executive Insight</h3>
        <p>{summary.explanation}</p>
      </div>

    <button
  style={styles.exportBtn}
  onClick={() =>
    window.open("http://localhost:5000/api/export/executive-report")
  }
>
  Download Executive Report (PDF)
</button>
    </div>
  );
}

function KPI({ title, value, highlight }) {
  return (
    <div style={{
      ...styles.kpiCard,
      background: highlight
        ? "linear-gradient(135deg,#2563eb,#1e40af)"
        : "white",
      color: highlight ? "white" : "#1e293b"
    }}>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}

const styles = {
  title: {
    fontSize: "30px",
    fontWeight: "700",
    color: "#1e3a8a"
  },

  subtitle: {
    color: "#64748b",
    marginBottom: "30px"
  },

  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
    gap: "20px",
    marginBottom: "30px"
  },

  kpiCard: {
    padding: "25px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
  },

  card: {
    background: "white",
    padding: "30px",
    borderRadius: "20px",
    marginBottom: "30px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
  },

  aiBox: {
    background: "#f1f5f9",
    padding: "25px",
    borderRadius: "15px",
    marginBottom: "30px"
  },

  exportBtn: {
    padding: "12px 25px",
    borderRadius: "12px",
    border: "none",
    background: "#2563eb",
    color: "white",
    cursor: "pointer"
  }
};

export default AnalyticsPage;