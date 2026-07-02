from flask import Blueprint, jsonify

alerts_bp = Blueprint("alerts", __name__)


@alerts_bp.get("")
def list_alerts():
    return jsonify(
        [
            {"id": 1, "level": "Critical", "message": "Spike detected near Velachery", "time": "13:58"},
            {"id": 2, "level": "High", "message": "Repeat theft pattern in T Nagar", "time": "11:22"},
            {"id": 3, "level": "Medium", "message": "Patrol density below target", "time": "10:05"},
        ]
    )
