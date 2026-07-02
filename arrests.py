from flask import Blueprint, jsonify, request

from services.json_store import create_item, delete_item, read_items, update_item

arrests_bp = Blueprint("arrests", __name__)


@arrests_bp.get("")
def list_arrests():
    return jsonify(read_items("arrests"))


@arrests_bp.post("")
def create_arrest():
    payload = request.get_json(force=True)
    return jsonify(create_item("arrests", payload, id_prefix="CS-ARR")), 201


@arrests_bp.put("/<int:item_id>")
def edit_arrest(item_id):
    updated = update_item("arrests", item_id, request.get_json(force=True))
    if not updated:
        return jsonify({"error": "Arrest record not found"}), 404
    return jsonify(updated)


@arrests_bp.delete("/<int:item_id>")
def remove_arrest(item_id):
    if not delete_item("arrests", item_id):
        return jsonify({"error": "Arrest record not found"}), 404
    return jsonify({"deleted": True})
