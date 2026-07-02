def calculate_hotspots(incidents):
    areas = {}
    for incident in incidents:
        area = incident.get("location", "Unknown")
        areas[area] = areas.get(area, 0) + 1
    return [{"area": area, "count": count} for area, count in areas.items()]
