from flask import Flask, jsonify, send_file, request
from flask_cors import CORS
import random
import numpy as np
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import inch
import io
from sklearn.ensemble import IsolationForest
from datetime import datetime
import csv
from urllib.parse import unquote

app = Flask(__name__)
CORS(app)

# --------------------------------------------------
# TRAIN AI MODEL (Isolation Forest)
# --------------------------------------------------

normal_data = np.array([
    [7.2, 3.0, 25],
    [7.0, 2.5, 26],
    [7.4, 3.5, 24],
    [7.1, 2.8, 25],
    [7.3, 3.2, 27],
])

model = IsolationForest(contamination=0.2, random_state=42)
model.fit(normal_data)

# --------------------------------------------------
# ENTERPRISE RIVER DATASET
# --------------------------------------------------

rivers = [
    {"name": "Ganga - Varanasi", "position": [25.3176, 82.9739], "state": "Uttar Pradesh"},
    {"name": "Yamuna - Delhi", "position": [28.6139, 77.2090], "state": "Delhi"},
    {"name": "Godavari - Nashik", "position": [19.9975, 73.7898], "state": "Maharashtra"},
    {"name": "Krishna - Sangli", "position": [16.8524, 74.5815], "state": "Maharashtra"},
    {"name": "Narmada - Jabalpur", "position": [23.1815, 79.9864], "state": "Madhya Pradesh"},
    {"name": "Brahmaputra - Guwahati", "position": [26.1445, 91.7362], "state": "Assam"},
    {"name": "Kaveri - Mysuru", "position": [12.2958, 76.6394], "state": "Karnataka"},
    {"name": "Mahanadi - Cuttack", "position": [20.4625, 85.8828], "state": "Odisha"},
    {"name": "Hooghly - Kolkata", "position": [22.5726, 88.3639], "state": "West Bengal"},
    {"name": "Sutlej - Ludhiana", "position": [30.9010, 75.8573], "state": "Punjab"},
    {"name": "Tapi - Burhanpur", "position": [21.3080, 76.2290], "state": "Madhya Pradesh"},
    {"name": "Tungabhadra - Hospet", "position": [15.2667, 76.3900], "state": "Karnataka"},
]

# --------------------------------------------------
# GENERATE RISK USING AI MODEL
# --------------------------------------------------

def generate_risk():
    ph = round(random.uniform(6.0, 9.0), 2)
    turbidity = round(random.uniform(1, 10), 2)
    temperature = round(random.uniform(20, 35), 2)

    sample = np.array([[ph, turbidity, temperature]])
    prediction = model.predict(sample)

    if prediction[0] == -1:
        risk = random.randint(60, 100)
    else:
        risk = random.randint(10, 50)

    return ph, turbidity, temperature, risk

# --------------------------------------------------
# WATER DATA ENDPOINT
# --------------------------------------------------

@app.route("/api/water-data")
def get_water_data():
    river_data = []

    for river in rivers:
        ph, turbidity, temperature, risk = generate_risk()

        river_data.append({
            "name": river["name"],
            "state": river["state"],
            "position": river["position"],
            "ph": ph,
            "turbidity": turbidity,
            "temperature": temperature,
            "risk": risk
        })

    return jsonify(river_data)

# --------------------------------------------------
# FORECAST ENDPOINT
# --------------------------------------------------

@app.route("/api/forecast/<river_name>")
def forecast(river_name):

    river_name = unquote(river_name)

    selected_river = next(
        (r for r in rivers if r["name"] == river_name),
        None
    )

    if not selected_river:
        return jsonify({"error": "River not found"}), 404

    ph, turbidity, temperature, current_risk = generate_risk()

    previous_risk = max(0, min(100, current_risk + random.randint(-8, 8)))

    if current_risk > previous_risk:
        trend = "up"
    elif current_risk < previous_risk:
        trend = "down"
    else:
        trend = "stable"

    future = []
    base = current_risk

    for _ in range(24):
        variation = random.randint(-5, 6)
        base = max(0, min(100, base + variation))
        future.append(base)

    confidence = random.randint(85, 95)

    return jsonify({
        "river": river_name,
        "state": selected_river["state"],
        "currentRisk": current_risk,
        "previousRisk": previous_risk,
        "trend": trend,
        "prediction": future,
        "confidence": confidence,
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    })

# --------------------------------------------------
# CSV EXPORT
# --------------------------------------------------

@app.route("/api/export/csv/<river_name>")
def export_csv(river_name):

    river_name = unquote(river_name)

    forecast_response = forecast(river_name)
    forecast_data = forecast_response.get_json()

    if "error" in forecast_data:
        return jsonify(forecast_data), 404

    output = io.StringIO()
    writer = csv.writer(output)

    writer.writerow(["Hour", "Predicted Risk"])

    for i, value in enumerate(forecast_data["prediction"], start=1):
        writer.writerow([f"{i}h", value])

    output.seek(0)

    return send_file(
        io.BytesIO(output.getvalue().encode()),
        mimetype="text/csv",
        as_attachment=True,
        download_name=f"{river_name}_forecast.csv"
    )

# --------------------------------------------------
# ANALYTICS SUMMARY
# --------------------------------------------------

@app.route("/api/analytics-summary")
def analytics_summary():

    river_data = get_water_data().json

    total = len(river_data)

    avg_risk = round(
        sum(r["risk"] for r in river_data) / total
    )

    high_risk = len([r for r in river_data if r["risk"] > 70])

    historical = [
        max(0, min(100, avg_risk + random.randint(-10, 10)))
        for _ in range(7)
    ]

    volatility = max(historical) - min(historical)

    if avg_risk < 40:
        grade = "A"
    elif avg_risk < 60:
        grade = "B"
    elif avg_risk < 75:
        grade = "C"
    else:
        grade = "D"

    explanation = (
        "National contamination levels remain controlled."
        if avg_risk < 50
        else "Elevated contamination risk detected in multiple states."
    )

    return jsonify({
        "totalRivers": total,
        "avgRisk": avg_risk,
        "highRiskCount": high_risk,
        "historical": historical,
        "volatility": volatility,
        "grade": grade,
        "explanation": explanation
    })
# --------------------------------------------------
# CONTROL SUMMARY (FOR REPORTS PAGE)
# --------------------------------------------------

@app.route("/api/control-summary")
def control_summary():

    river_data = get_water_data().get_json()

    state_map = {}

    for r in river_data:
        state_map.setdefault(r["state"], []).append(r["risk"])

    summary = []

    for state, risks in state_map.items():
        avg = round(sum(risks) / len(risks))

        if avg < 40:
            level = "Stable"
        elif avg < 70:
            level = "Caution"
        else:
            level = "Emergency"

        summary.append({
            "state": state,
            "avgRisk": avg,
            "level": level
        })

    national_avg = round(
        sum(r["risk"] for r in river_data) / len(river_data)
    )

    if national_avg < 40:
        national_status = "Stable"
    elif national_avg < 70:
        national_status = "Caution"
    else:
        national_status = "Emergency"

    return jsonify({
        "nationalStatus": national_status,
        "states": summary
    })

# --------------------------------------------------
# EXECUTIVE REPORT PDF
# --------------------------------------------------

@app.route("/api/export/executive-report")
def export_executive_report():

    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=A4)

    elements = []
    styles = getSampleStyleSheet()

    elements.append(Paragraph("<b>National River Intelligence Report</b>", styles["Title"]))
    elements.append(Spacer(1, 0.3 * inch))

    elements.append(Paragraph("Executive Summary:", styles["Heading2"]))
    elements.append(Spacer(1, 0.2 * inch))

    elements.append(Paragraph(
        "Elevated contamination risk detected in multiple states.",
        styles["Normal"]
    ))

    elements.append(Spacer(1, 0.5 * inch))

    data = [
        ["Metric", "Value"],
        ["National Risk Index", "63"],
        ["High Risk Rivers", "3"],
        ["Executive Grade", "C"],
    ]

    table = Table(data)
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.lightblue),
        ("GRID", (0, 0), (-1, -1), 1, colors.grey)
    ]))

    elements.append(table)

    doc.build(elements)
    buffer.seek(0)

    return send_file(
        buffer,
        as_attachment=True,
        download_name="Executive_Report.pdf",
        mimetype="application/pdf"
    )

# --------------------------------------------------
# CONTROL ACTIONS
# --------------------------------------------------

@app.route("/api/force-emergency", methods=["POST"])
def force_emergency():
    return jsonify({"status": "Emergency Mode Activated"})

@app.route("/api/reset-system", methods=["POST"])
def reset_system():
    return jsonify({"status": "System Reset Complete"})

@app.route("/api/refresh-data", methods=["POST"])
def refresh_data():
    return jsonify({"status": "Monitoring Refreshed"})

# --------------------------------------------------
# RUN SERVER
# --------------------------------------------------

if __name__ == "__main__":
    app.run(debug=True, port=5000)