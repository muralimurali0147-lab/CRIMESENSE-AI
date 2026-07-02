from flask import Blueprint, jsonify, request

from services.sos_store import load_sos_alerts, save_sos_alert

sos_bp = Blueprint("sos", __name__)


@sos_bp.get("")
def list_sos_alerts():
    return jsonify(load_sos_alerts())


@sos_bp.post("")
def create_sos_alert():
    return jsonify(save_sos_alert(request.get_json(force=True))), 201
