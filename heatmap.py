def build_heatmap_points(hotspots):
    return [
        [item["lat"], item["lng"], item["risk"] / 100]
        for item in hotspots
        if "lat" in item and "lng" in item and "risk" in item
    ]
