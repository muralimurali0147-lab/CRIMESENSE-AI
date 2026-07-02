import json
import os
from datetime import datetime


COMPLAINTS_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "dataset", "complaints.json")
)


def load_complaints():
    if not os.path.exists(COMPLAINTS_PATH):
        return []
    with open(COMPLAINTS_PATH, encoding="utf-8") as complaints_file:
        return json.load(complaints_file)


def save_complaint(payload):
    complaints = load_complaints()
    next_id = max([item["id"] for item in complaints], default=0) + 1
    case_id = f"CS-CMP-{datetime.now().year}-{next_id:04d}"
    complaint = {
        "id": next_id,
        "caseId": case_id,
        "name": payload.get("name") or "Anonymous",
        "phone": payload.get("phone") or "",
        "type": payload.get("type") or "General Complaint",
        "location": payload.get("location") or "Not specified",
        "description": payload.get("description") or "",
        "status": "New",
        "createdAt": datetime.now().strftime("%Y-%m-%d %H:%M"),
    }
    complaints.insert(0, complaint)
    os.makedirs(os.path.dirname(COMPLAINTS_PATH), exist_ok=True)
    with open(COMPLAINTS_PATH, "w", encoding="utf-8") as complaints_file:
        json.dump(complaints, complaints_file, indent=2)
    return complaint
