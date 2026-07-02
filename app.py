import os

from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS

from config import Config
from routes.analytics import analytics_bp
from routes.alerts import alerts_bp
from routes.arrests import arrests_bp
from routes.auth import auth_bp
from routes.complaints import complaints_bp
from routes.crime import crime_bp
from routes.datasets import datasets_bp
from routes.maps import maps_bp
from routes.reports import reports_bp
from routes.sos import sos_bp
from routes.victims import victims_bp


def create_app():
    frontend_dist = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend", "dist"))
    app = Flask(__name__, static_folder=frontend_dist, static_url_path="")
    app.config.from_object(Config)
    CORS(app)

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(crime_bp, url_prefix="/api/crimes")
    app.register_blueprint(victims_bp, url_prefix="/api/victims")
    app.register_blueprint(arrests_bp, url_prefix="/api/arrests")
    app.register_blueprint(analytics_bp, url_prefix="/api/analytics")
    app.register_blueprint(reports_bp, url_prefix="/api/reports")
    app.register_blueprint(alerts_bp, url_prefix="/api/alerts")
    app.register_blueprint(datasets_bp, url_prefix="/api/datasets")
    app.register_blueprint(maps_bp, url_prefix="/api/maps")
    app.register_blueprint(complaints_bp, url_prefix="/api/complaints")
    app.register_blueprint(sos_bp, url_prefix="/api/sos")

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok", "service": "CrimeSense-AI"})

    @app.get("/")
    def index():
        return send_from_directory(frontend_dist, "index.html")

    @app.get("/<path:path>")
    def serve_frontend(path):
        requested_file = os.path.join(frontend_dist, path)
        if os.path.exists(requested_file) and os.path.isfile(requested_file):
            return send_from_directory(frontend_dist, path)
        return send_from_directory(frontend_dist, "index.html")

    return app


if __name__ == "__main__":
    create_app().run(debug=True, host="0.0.0.0", port=5000)
