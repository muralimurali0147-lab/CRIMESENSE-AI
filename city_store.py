TAMIL_NADU_CITIES = {
    "chennai": {"name": "Chennai", "lat": 13.0827, "lng": 80.2707, "zoom": 12},
    "coimbatore": {"name": "Coimbatore", "lat": 11.0168, "lng": 76.9558, "zoom": 12},
    "madurai": {"name": "Madurai", "lat": 9.9252, "lng": 78.1198, "zoom": 12},
    "tiruchirappalli": {"name": "Tiruchirappalli", "lat": 10.7905, "lng": 78.7047, "zoom": 12},
    "trichy": {"name": "Tiruchirappalli", "lat": 10.7905, "lng": 78.7047, "zoom": 12},
    "salem": {"name": "Salem", "lat": 11.6643, "lng": 78.146, "zoom": 12},
    "tirunelveli": {"name": "Tirunelveli", "lat": 8.7139, "lng": 77.7567, "zoom": 12},
    "thoothukudi": {"name": "Thoothukudi", "lat": 8.7642, "lng": 78.1348, "zoom": 12},
    "vellore": {"name": "Vellore", "lat": 12.9165, "lng": 79.1325, "zoom": 12},
    "erode": {"name": "Erode", "lat": 11.341, "lng": 77.7172, "zoom": 12},
    "thanjavur": {"name": "Thanjavur", "lat": 10.7867, "lng": 79.1378, "zoom": 12},
    "dindigul": {"name": "Dindigul", "lat": 10.3673, "lng": 77.9803, "zoom": 12},
    "kanyakumari": {"name": "Kanyakumari", "lat": 8.0883, "lng": 77.5385, "zoom": 12},
    "cuddalore": {"name": "Cuddalore", "lat": 11.748, "lng": 79.7714, "zoom": 12},
    "kanchipuram": {"name": "Kanchipuram", "lat": 12.8342, "lng": 79.7036, "zoom": 12},
}


def city_options():
    seen = {}
    for city in TAMIL_NADU_CITIES.values():
        seen[city["name"]] = city
    return sorted(seen.values(), key=lambda item: item["name"])


def find_city(name):
    if not name:
        return None
    return TAMIL_NADU_CITIES.get(name.strip().lower())
