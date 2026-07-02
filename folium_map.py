import os

import folium
from folium.plugins import HeatMap


MAP_OUTPUT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "static", "tamilnadu_hotspots.html"))


def build_tamilnadu_hotspot_map(hotspots, city=None):
    os.makedirs(os.path.dirname(MAP_OUTPUT), exist_ok=True)
    center = [city["lat"], city["lng"]] if city else [11.1271, 78.6569]
    zoom = city["zoom"] if city else 7

    crime_map = folium.Map(
        location=center,
        zoom_start=zoom,
        tiles="OpenStreetMap",
        control_scale=True,
    )

    if city:
        folium.Marker(
            location=center,
            tooltip=f"Search city: {city['name']}",
            popup=f"<strong>{city['name']}</strong>",
            icon=folium.Icon(color="blue", icon="search"),
        ).add_to(crime_map)

    heat_points = []
    for spot in hotspots:
        lat = spot["lat"]
        lng = spot["lng"]
        risk = spot["risk"]
        heat_points.append([lat, lng, risk / 100])

        color = "#dc2626" if risk >= 85 else "#f97316" if risk >= 70 else "#2563eb"
        folium.CircleMarker(
            location=[lat, lng],
            radius=10 + (risk / 10),
            color=color,
            fill=True,
            fill_color=color,
            fill_opacity=0.68,
            popup=folium.Popup(
                f"<strong>{spot['area']}</strong><br>Risk score: {risk}%",
                max_width=220,
            ),
            tooltip=f"{spot['area']} - {risk}% risk",
        ).add_to(crime_map)

    if heat_points:
        HeatMap(heat_points, radius=34, blur=22, min_opacity=0.25).add_to(crime_map)

    folium.LayerControl().add_to(crime_map)
    crime_map.save(MAP_OUTPUT)
    return MAP_OUTPUT
