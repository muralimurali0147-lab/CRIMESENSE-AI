import json
import os
from datetime import datetime


DATASET_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "dataset"))


def path_for(name):
    return os.path.join(DATASET_DIR, f"{name}.json")


def read_items(name, fallback=None):
    path = path_for(name)
    if not os.path.exists(path):
        return fallback or []
    with open(path, encoding="utf-8") as data_file:
        return json.load(data_file)


def write_items(name, items):
    os.makedirs(DATASET_DIR, exist_ok=True)
    with open(path_for(name), "w", encoding="utf-8") as data_file:
        json.dump(items, data_file, indent=2)


def create_item(name, payload, fallback=None, id_prefix=None):
    items = read_items(name, fallback)
    next_id = max([item.get("id", 0) for item in items], default=0) + 1
    item = {"id": next_id, **payload}
    if id_prefix and "caseId" not in item:
        item["caseId"] = f"{id_prefix}-{datetime.now().year}-{next_id:04d}"
    item.setdefault("createdAt", datetime.now().strftime("%Y-%m-%d %H:%M"))
    items.insert(0, item)
    write_items(name, items)
    return item


def update_item(name, item_id, payload, fallback=None):
    items = read_items(name, fallback)
    for index, item in enumerate(items):
        if item.get("id") == item_id:
            items[index] = {**item, **payload, "id": item_id}
            write_items(name, items)
            return items[index]
    return None


def delete_item(name, item_id, fallback=None):
    items = read_items(name, fallback)
    remaining = [item for item in items if item.get("id") != item_id]
    if len(remaining) == len(items):
        return False
    write_items(name, remaining)
    return True
