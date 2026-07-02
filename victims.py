from flask import Blueprint, jsonify

victims_bp = Blueprint("victims", __name__)


@victims_bp.get("")
def list_victims():
    return jsonify(
        [
            {"id": 1, "name": "Protected Identity", "caseId": "CS-2026-001", "support": "Assigned"},
            {"id": 2, "name": "Protected Identity", "caseId": "CS-2026-003", "support": "Urgent"},
        ]
    )
