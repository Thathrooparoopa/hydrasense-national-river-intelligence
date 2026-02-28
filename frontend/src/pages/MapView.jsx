import { useEffect, useState } from "react";
import axios from "axios";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

function MapView() {
  const [rivers, setRivers] = useState([]);
  const [selectedState, setSelectedState] = useState("All");
  const [riskFilter, setRiskFilter] = useState(0);
  const [mapType, setMapType] = useState("street");

  useEffect(() => {
    fetchData();

    // Auto refresh every 30 seconds
    const interval = setInterval(() => {
      fetchData();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/water-data");
      setRivers(res.data);
    } catch (err) {
      console.log("Map fetch error");
    }
  };

  const getColor = (risk) => {
    if (risk < 30) return "#22c55e";
    if (risk < 60) return "#f59e0b";
    if (risk < 80) return "#ef4444";
    return "#7f1d1d";
  };

  const states = [
    "All",
    ...new Set(rivers.map((r) => r.state).filter(Boolean))
  ];

  const filteredRivers = rivers.filter((r) => {
    const stateMatch =
      selectedState === "All" || r.state === selectedState;

    const riskMatch = r.risk >= riskFilter;

    return stateMatch && riskMatch;
  });

  const tileUrl =
    mapType === "street"
      ? "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      : "https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png";

  return (
    <div>

      {/* HEADER */}
      <div style={styles.header}>
        <h1 style={styles.title}>
          National River Heat Intelligence Map
        </h1>
        <p style={styles.subtitle}>
          AI-powered real-time geospatial contamination monitoring
        </p>
      </div>

      {/* CONTROL PANEL */}
      <div style={styles.controlPanel}>

        {/* STATE FILTER */}
        <div>
          <label style={styles.label}>Filter by State</label>
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            style={styles.dropdown}
          >
            {states.map((state) => (
              <option key={state}>{state}</option>
            ))}
          </select>
        </div>

        {/* RISK SLIDER */}
        <div>
          <label style={styles.label}>
            Minimum Risk: {riskFilter}
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={riskFilter}
            onChange={(e) =>
              setRiskFilter(Number(e.target.value))
            }
            style={{ width: "200px" }}
          />
        </div>

        {/* MAP TYPE */}
        <div>
          <label style={styles.label}>Map Type</label>
          <select
            value={mapType}
            onChange={(e) => setMapType(e.target.value)}
            style={styles.dropdown}
          >
            <option value="street">Street</option>
            <option value="satellite">Satellite</option>
          </select>
        </div>

      </div>

      {/* MAP CARD */}
      <div style={styles.mapCard}>
        <MapContainer
          center={[22.9734, 78.6569]}
          zoom={5}
          style={{ height: "600px", borderRadius: "20px" }}
        >
          <TileLayer url={tileUrl} />

          {filteredRivers.map((river, index) => (
            <CircleMarker
              key={index}
              center={river.position}
              radius={river.risk > 70 ? 18 : 12}
              pathOptions={{
                color: getColor(river.risk),
                fillColor: getColor(river.risk),
                fillOpacity: 0.75
              }}
            >
              <Popup>
                <strong>{river.name}</strong>
                <br />
                State: {river.state}
                <br />
                Risk: {river.risk}
                <br />
                pH: {river.ph}
                <br />
                Turbidity: {river.turbidity}
                <br />
                Temperature: {river.temperature}
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>

        {/* LEGEND */}
        <div style={styles.legend}>
          <div style={styles.legendTitle}>Risk Levels</div>

          <div style={styles.legendItem}>
            <span style={{ ...styles.colorBox, background: "#22c55e" }}></span>
            Low (0–30)
          </div>

          <div style={styles.legendItem}>
            <span style={{ ...styles.colorBox, background: "#f59e0b" }}></span>
            Moderate (30–60)
          </div>

          <div style={styles.legendItem}>
            <span style={{ ...styles.colorBox, background: "#ef4444" }}></span>
            High (60–80)
          </div>

          <div style={styles.legendItem}>
            <span style={{ ...styles.colorBox, background: "#7f1d1d" }}></span>
            Critical (80+)
          </div>

        </div>
      </div>

    </div>
  );
}

const styles = {
  header: {
    marginBottom: "25px"
  },

  title: {
    fontSize: "30px",
    fontWeight: "700",
    color: "#1e3a8a"
  },

  subtitle: {
    marginTop: "5px",
    color: "#64748b"
  },

  controlPanel: {
    display: "flex",
    gap: "30px",
    marginBottom: "25px",
    background: "white",
    padding: "20px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
  },

  label: {
    display: "block",
    marginBottom: "6px",
    fontSize: "14px",
    color: "#475569"
  },

  dropdown: {
    padding: "8px 12px",
    borderRadius: "10px",
    border: "1px solid #cbd5e1"
  },

  mapCard: {
    background: "white",
    padding: "20px",
    borderRadius: "25px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
    position: "relative"
  },

  legend: {
    position: "absolute",
    bottom: "30px",
    right: "30px",
    background: "white",
    padding: "15px 20px",
    borderRadius: "15px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
  },

  legendTitle: {
    fontWeight: "600",
    marginBottom: "10px"
  },

  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "6px",
    fontSize: "14px"
  },

  colorBox: {
    width: "14px",
    height: "14px",
    borderRadius: "4px"
  }
};

export default MapView;