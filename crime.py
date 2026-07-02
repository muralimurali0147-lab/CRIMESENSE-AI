from flask import Blueprint, jsonify, request

crime_bp = Blueprint("crime", __name__)

INCIDENTS = [
    {
        "id": 1,
        "caseId": "CS-2026-001",
        "type": "Robbery",
        "severity": "High",
        "status": "Investigating",
        "location": "Anna Nagar",
        "lat": 13.085,
        "lng": 80.210,
        "time": "09:35",
    },
    {
        "id": 2,
        "caseId": "CS-2026-002",
        "type": "Vehicle Theft",
        "severity": "Medium",
        "status": "Open",
        "location": "T Nagar",
        "lat": 13.041,
        "lng": 80.234,
        "time": "11:10",
    },
    {
        "id": 3,
        "caseId": "CS-2026-003",
        "type": "Assault",
        "severity": "Critical",
        "status": "Escalated",
        "location": "Velachery",
        "lat": 12.979,
        "lng": 80.221,
        "time": "13:50",
    },
]


@crime_bp.get("")
def list_crimes():
    return jsonify(INCIDENTS)


@crime_bp.get("/search")
def search_crimes():
    query = request.args.get("q", "").lower()
    if not query:
        return jsonify(INCIDENTS)
    results = [
        incident
        for incident in INCIDENTS
        if query in " ".join(str(value).lower() for value in incident.values())
    ]
    return jsonify(results)


@crime_bp.post("")
def create_crime():
    payload = request.get_json(force=True)
    incident = {"id": len(INCIDENTS) + 1, **payload}
    INCIDENTS.append(incident)
    return jsonify(incident), 201
