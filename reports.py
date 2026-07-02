from flask import Blueprint, jsonify, request

from services.json_store import create_item, delete_item, read_items, update_item

reports_bp = Blueprint("reports", __name__)


@reports_bp.get("")
def list_reports():
    return jsonify(read_items("reports"))


@reports_bp.post("")
def create_report():
    return jsonify(create_item("reports", request.get_json(force=True), id_prefix="CS-RPT")), 201


@reports_bp.put("/<int:item_id>")
def edit_report(item_id):
    updated = update_item("reports", item_id, request.get_json(force=True))
    if not updated:
        return jsonify({"error": "Report not found"}), 404
    return jsonify(updated)


@reports_bp.delete("/<int:item_id>")
def remove_report(item_id):
    if not delete_item("reports", item_id):
        return jsonify({"error": "Report not found"}), 404
    return jsonify({"deleted": True})
