import json
import os
from datetime import datetime
from urllib.parse import quote


SOS_EMAIL = "muralimurali0147@gmail.com"
SOS_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "dataset", "sos_alerts.json"))


def load_sos_alerts():
    if not os.path.exists(SOS_PATH):
        return []
    with open(SOS_PATH, encoding="utf-8") as sos_file:
        return json.load(sos_file)


def build_location_link(latitude, longitude):
    if latitude in (None, "") or longitude in (None, ""):
        return ""
    return f"https://www.openstreetmap.org/?mlat={latitude}&mlon={longitude}#map=18/{latitude}/{longitude}"


def build_mailto(alert):
    subject = quote(f"Women Safety SOS Alert #{alert['id']}")
    body = quote(
        "\n".join(
            [
                "Women Safety SOS Alert",
                f"Name: {alert['name']}",
                f"Phone: {alert['phone']}",
                f"Location: {alert['location']}",
                f"Coordinates: {alert['latitude']}, {alert['longitude']}",
                f"Map: {alert['mapLink']}",
                f"Message: {alert['message']}",
                f"Time: {alert['createdAt']}",
            ]
        )
    )
    return f"mailto:{SOS_EMAIL}?subject={subject}&body={body}"


def save_sos_alert(payload):
    alerts = load_sos_alerts()
    next_id = max([item["id"] for item in alerts], default=0) + 1
    alert = {
        "id": next_id,
        "name": payload.get("name") or "Anonymous",
        "phone": payload.get("phone") or "",
        "location": payload.get("location") or "Current location",
        "latitude": payload.get("latitude") or "",
        "longitude": payload.get("longitude") or "",
        "message": payload.get("message") or "Emergency help required.",
        "status": "SOS Raised",
        "recipient": SOS_EMAIL,
        "createdAt": datetime.now().strftime("%Y-%m-%d %H:%M"),
    }
    alert["mapLink"] = build_location_link(alert["latitude"], alert["longitude"])
    alert["mailto"] = build_mailto(alert)
    alerts.insert(0, alert)
    os.makedirs(os.path.dirname(SOS_PATH), exist_ok=True)
    with open(SOS_PATH, "w", encoding="utf-8") as sos_file:
        json.dump(alerts, sos_file, indent=2)
    return alert
