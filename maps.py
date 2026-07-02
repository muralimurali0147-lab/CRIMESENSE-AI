from flask import Blueprint, jsonify, request, send_file

from routes.analytics import HOTSPOTS
from services.city_store import city_options, find_city
from services.folium_map import build_tamilnadu_hotspot_map

maps_bp = Blueprint("maps", __name__)


@maps_bp.get("/tamilnadu-hotspots")
def tamilnadu_hotspots_map():
    city = find_city(request.args.get("city"))
    map_path = build_tamilnadu_hotspot_map(HOTSPOTS, city=city)
    return send_file(map_path)


@maps_bp.get("/cities")
def cities():
    return jsonify(city_options())
