import csv
import os


DATASET_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "dataset", "tamilnadu_crime_10yr.csv")
)


def _number(value):
    if value in (None, ""):
        return None
    try:
        number = float(value)
    except ValueError:
        return value
    return int(number) if number.is_integer() else number


def load_tamilnadu_crime_data():
    with open(DATASET_PATH, newline="", encoding="utf-8") as csv_file:
        rows = []
        for row in csv.DictReader(csv_file):
            row["year"] = int(row["year"])
            row["value"] = _number(row.get("value"))
            row["rate_per_lakh"] = _number(row.get("rate_per_lakh"))
            rows.append(row)
        return rows


def total_crime_trend():
    rows = load_tamilnadu_crime_data()
    return [
        {"year": row["year"], "cases": row["value"], "rate": row["rate_per_lakh"]}
        for row in rows
        if row["metric"] == "total_cognizable_crimes_ipc_sll" and row["value"] is not None
    ]


def latest_total_crime():
    trend = total_crime_trend()
    return max(trend, key=lambda item: item["year"]) if trend else {"year": None, "cases": 0, "rate": None}


def category_rates(year=2023):
    wanted = {
        "violent_crime_rate": "Violent",
        "murder_rate": "Murder",
        "rape_rate": "Rape",
        "kidnapping_rate": "Kidnapping",
        "robbery_dacoity_rate": "Robbery",
    }
    rows = load_tamilnadu_crime_data()
    return [
        {"name": wanted[row["metric"]], "value": row["rate_per_lakh"]}
        for row in rows
        if row["year"] == year and row["metric"] in wanted and row["rate_per_lakh"] is not None
    ]


def data_quality():
    rows = load_tamilnadu_crime_data()
    verified = [row for row in rows if row["source_status"] == "verified_public"]
    pending = [row for row in rows if row["source_status"] == "pending_source"]
    return {
        "records": len(rows),
        "verifiedRecords": len(verified),
        "pendingRecords": len(pending),
        "yearsCovered": sorted({row["year"] for row in rows}),
    }
