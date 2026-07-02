import hashlib

from flask import Blueprint, jsonify, request

from services.json_store import read_items, write_items

auth_bp = Blueprint("auth", __name__)


def hash_password(password):
    return hashlib.sha256(password.encode("utf-8")).hexdigest()


def public_user(user):
    return {"id": user["id"], "name": user["name"], "email": user["email"], "role": user.get("role", "Officer")}


@auth_bp.post("/register")
def register():
    payload = request.get_json(force=True)
    email = (payload.get("email") or "").strip().lower()
    password = payload.get("password") or ""
    name = payload.get("name") or "Officer"
    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400
    users = read_items("users")
    if any(user["email"].lower() == email for user in users):
        return jsonify({"error": "Email already registered"}), 409
    next_id = max([user.get("id", 0) for user in users], default=0) + 1
    user = {
        "id": next_id,
        "name": name,
        "email": email,
        "passwordHash": hash_password(password),
        "role": "Crime Analyst",
    }
    users.append(user)
    write_items("users", users)
    return jsonify({"token": f"demo-token-{next_id}", "user": public_user(user)}), 201


@auth_bp.post("/login")
def login():
    payload = request.get_json(force=True)
    email = (payload.get("email") or "").strip().lower()
    password = payload.get("password") or ""
    users = read_items("users")
    user = next((item for item in users if item["email"].lower() == email), None)
    if not user or user["passwordHash"] != hash_password(password):
        return jsonify({"error": "Invalid email or password"}), 401
    return jsonify({"token": f"demo-token-{user['id']}", "user": public_user(user)})
