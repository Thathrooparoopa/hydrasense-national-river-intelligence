import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Forecast() {
  const forecastData = [
    { day: "Mon", risk: 65 },
    { day: "Tue", risk: 72 },
    { day: "Wed", risk: 80 },
    { day: "Thu", risk: 78 },
    { day: "Fri", risk: 85 },
    { day: "Sat", risk: 88 },
    { day: "Sun", risk: 92 }
  ];

  return (
    <div>
      <h2 style={styles.pageTitle}>7-Day Risk Forecast</h2>

      {/* Summary Cards */}
      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <h4>Highest Risk</h4>
          <p style={styles.cardValue}>92</p>
        </div>

        <div style={styles.card}>
          <h4>Average Risk</h4>
          <p style={styles.cardValue}>80</p>
        </div>

        <div style={styles.card}>
          <h4>Trend</h4>
          <p style={styles.cardValue}>Rising ↑</p>
        </div>
      </div>

      {/* Chart */}
      <div style={styles.chartContainer}>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="risk"
              stroke="#2563eb"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Forecast Table */}
      <div style={styles.tableContainer}>
        <h3>Detailed Forecast</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Day</th>
              <th>Predicted Risk</th>
              <th>Alert Level</th>
            </tr>
          </thead>
          <tbody>
            {forecastData.map((item, index) => (
              <tr key={index}>
                <td>{item.day}</td>
                <td>{item.risk}</td>
                <td style={{ color: item.risk > 85 ? "red" : "orange" }}>
                  {item.risk > 85 ? "Emergency" : "Warning"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  pageTitle: {
    fontSize: "26px",
    fontWeight: "600",
    marginBottom: "30px"
  },

  cardContainer: {
    display: "flex",
    gap: "20px",
    marginBottom: "30px"
  },

  card: {
    flex: 1,
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)"
  },

  cardValue: {
    fontSize: "24px",
    fontWeight: "bold",
    marginTop: "10px"
  },

  chartContainer: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
    marginBottom: "30px"
  },

  tableContainer: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px"
  }
};

export default Forecast;