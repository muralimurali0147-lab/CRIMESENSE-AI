from flask import Blueprint, jsonify

from services.data_store import category_rates, data_quality, latest_total_crime, total_crime_trend

analytics_bp = Blueprint("analytics", __name__)

HOTSPOTS = [
    {"area": "Anna Nagar", "risk": 91, "lat": 13.085, "lng": 80.21},
    {"area": "T Nagar", "risk": 76, "lat": 13.041, "lng": 80.234},
    {"area": "Velachery", "risk": 84, "lat": 12.979, "lng": 80.221},
    {"area": "Adyar", "risk": 63, "lat": 13.006, "lng": 80.257},
    {"area": "Coimbatore", "risk": 72, "lat": 11.0168, "lng": 76.9558},
    {"area": "Madurai", "risk": 68, "lat": 9.9252, "lng": 78.1198},
    {"area": "Tiruchirappalli", "risk": 64, "lat": 10.7905, "lng": 78.7047},
    {"area": "Salem", "risk": 59, "lat": 11.6643, "lng": 78.146},
]


@analytics_bp.get("/summary")
def summary():
    latest = latest_total_crime()
    trend = total_crime_trend()
    return jsonify(
        {
            "totalCases": latest["cases"],
            "activeCases": 318,
            "resolvedRate": 74,
            "hotspots": 12,
            "trend": [{"month": str(item["year"]), "cases": item["cases"], "resolved": None} for item in trend],
            "categories": category_rates(2023),
            "dataQuality": data_quality(),
            "latestYear": latest["year"],
            "latestRate": latest["rate"],
        }
    )


@analytics_bp.get("/tamilnadu-trend")
def tamilnadu_trend():
    return jsonify({"trend": total_crime_trend(), "quality": data_quality()})


@analytics_bp.get("/hotspots")
def hotspots():
    return jsonify(HOTSPOTS)
