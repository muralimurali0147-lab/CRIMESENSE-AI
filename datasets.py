from flask import Blueprint, jsonify

from services.data_store import data_quality, load_tamilnadu_crime_data, total_crime_trend

datasets_bp = Blueprint("datasets", __name__)


@datasets_bp.get("/tamilnadu-crimes")
def tamilnadu_crimes():
    return jsonify(
        {
            "state": "Tamil Nadu",
            "records": load_tamilnadu_crime_data(),
            "trend": total_crime_trend(),
            "quality": data_quality(),
        }
    )
