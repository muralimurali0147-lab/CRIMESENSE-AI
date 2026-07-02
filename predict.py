def predict_crime_risk(features):
    severity_score = {"low": 30, "medium": 55, "high": 78, "critical": 92}
    severity = str(features.get("severity", "medium")).lower()
    return {"riskScore": severity_score.get(severity, 55), "label": "Elevated"}
