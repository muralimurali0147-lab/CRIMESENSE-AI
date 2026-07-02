def map_marker(item):
    return {
        "position": [item.get("lat"), item.get("lng")],
        "label": item.get("area") or item.get("location"),
        "risk": item.get("risk"),
    }
