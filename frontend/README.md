# 🌊 HydraSense – National River Intelligence & Risk Monitoring System

HydraSense is an AI-powered full-stack web application designed to monitor, analyze, and forecast contamination risks across major Indian river systems in real time.

It combines:

- ⚛ React (Frontend)
- 🐍 Flask (Backend API)
- 🤖 Isolation Forest (AI anomaly detection)
- 📊 Chart.js (Forecast Visualization)
- 📄 ReportLab (PDF Report Generation)

---

## 🚀 Features

### 🔹 Dashboard
- Real-time river monitoring
- Live system status
- AI risk detection
- Auto-refresh contamination metrics

### 🔹 Forecast System
- 24-hour AI risk prediction
- Trend detection (Increasing / Decreasing / Stable)
- Confidence score
- CSV export of forecast data

### 🔹 Map View
- River geolocation tracking
- State-based monitoring
- IoT sensor mapping

### 🔹 Analytics
- National risk index
- Risk grading system (A / B / C / D)
- Historical volatility analysis
- High-risk river detection

### 🔹 Reports & Control Center
- National status banner (Stable / Caution / Emergency)
- State-wise risk control table
- Priority alert states
- Incident log system
- Emergency action panel

### 🔹 Admin Panel
- Protected admin-only route
- Role-based access control

---

## 🏗 Project Architecture

```
HydraSense/
│
├── frontend/ (React + Vite)
│   ├── pages/
│   ├── components/
│   ├── App.jsx
│   └── package.json
│
├── backend/
│   └── app.py
│
└── README.md
```

---

## ⚙️ Backend Setup (Flask)

### 1️⃣ Create Virtual Environment

```bash
python -m venv venv
venv\Scripts\activate
```

### 2️⃣ Install Dependencies

```bash
pip install flask flask-cors numpy scikit-learn reportlab
```

### 3️⃣ Run Backend Server

```bash
python app.py
```

Backend runs at:

```
http://localhost:5000
```

---

## 💻 Frontend Setup (React + Vite)

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Start Development Server

```bash
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 🔗 API Endpoints

| Endpoint | Description |
|----------|------------|
| `/api/water-data` | Returns live river contamination data |
| `/api/forecast/<river_name>` | 24-hour AI forecast |
| `/api/export/csv/<river_name>` | CSV forecast export |
| `/api/analytics-summary` | National analytics summary |
| `/api/control-summary` | State control monitoring |
| `/api/export/executive-report` | Executive PDF report |
| `/api/force-emergency` | Trigger emergency mode |
| `/api/reset-system` | Reset monitoring |
| `/api/refresh-data` | Refresh live data |

---

## 🤖 AI Model

HydraSense uses:

- Isolation Forest (Anomaly Detection)
- Features:
  - pH Level
  - Turbidity
  - Temperature

The model classifies contamination risk dynamically.

---

## 📊 Tech Stack

**Frontend**
- React
- Vite
- Axios
- Chart.js
- Framer Motion

**Backend**
- Flask
- Flask-CORS
- Scikit-Learn
- NumPy
- ReportLab

---

## 🔐 Authentication

- Role-based access
- Admin protected routes
- Login system with context-based session handling

---

## 🌍 Rivers Covered

- Ganga – Varanasi
- Yamuna – Delhi
- Godavari – Nashik
- Krishna – Sangli
- Narmada – Jabalpur
- Brahmaputra – Guwahati
- Kaveri – Mysuru
- Mahanadi – Cuttack
- Hooghly – Kolkata
- Sutlej – Ludhiana
- Tapi – Burhanpur
- Tungabhadra – Hospet

---

## 📈 Future Enhancements

- WebSocket real-time push updates
- Cloud deployment (AWS / Azure)
- IoT hardware integration
- Machine learning retraining pipeline
- Mobile application support

---

## 👨‍💻 Developed By
Name:THATHROOPA V

HydraSense Project  
National Water Intelligence System  
Built using modern full-stack architecture.

---

## 📜 License

This project is for academic / research purposes.

---

## ⭐ If You Like This Project

Star the repository and contribute!

---
