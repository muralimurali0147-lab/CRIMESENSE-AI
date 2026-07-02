def generate_report(summary):
    return {
        "title": "CrimeSense Intelligence Brief",
        "totalCases": summary.get("totalCases", 0),
        "recommendation": "Increase patrol allocation in high-risk hotspots.",
    }
