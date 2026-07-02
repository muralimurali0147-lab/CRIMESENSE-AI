import os


class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "crimesense-dev-secret")
    DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///crimesense.db")
    UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), "uploads")
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024
