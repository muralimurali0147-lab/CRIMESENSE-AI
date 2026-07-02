from flask import Blueprint, jsonify, request

from services.complaint_store import load_complaints, save_complaint
from services.json_store import delete_item, update_item

complaints_bp = Blueprint("complaints", __name__)


@complaints_bp.get("")
def list_complaints():
    return jsonify(load_complaints())


@complaints_bp.post("")
def create_complaint():
    payload = request.get_json(force=True)
    if not payload.get("description"):
        return jsonify({"error": "Description is required"}), 400
    return jsonify(save_complaint(payload)), 201


@complaints_bp.put("/<int:item_id>")
def edit_complaint(item_id):
    updated = update_item("complaints", item_id, request.get_json(force=True))
    if not updated:
        return jsonify({"error": "Complaint not found"}), 404
    return jsonify(updated)


@complaints_bp.delete("/<int:item_id>")
def remove_complaint(item_id):
    if not delete_item("complaints", item_id):
        return jsonify({"error": "Complaint not found"}), 404
    return jsonify({"deleted": True})
