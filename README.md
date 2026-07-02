# CrimeSense-AI

CrimeSense-AI is a full-stack crime analytics dashboard with a Flask backend and a React/Vite frontend.

## Run Merged App

Build the React frontend once, then run Flask. Flask will serve both the dashboard and the backend APIs from one port.

```bash
cd frontend
npm install
npm run build
cd ../backend
pip install -r requirements.txt
python app.py
```

Open `http://localhost:5000`.

## Run Separately During Development

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend runs on `http://localhost:5000`.

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Features

- Premium command-center dashboard
- Incident, victim, arrest, report, alert, and analytics APIs
- Heat map data endpoint
- OpenStreetMap + Folium live hotspot map
- City search for Tamil Nadu map view
- People complaint form with case application number
- Women safety SOS alert with location mail draft
- Tamil Nadu crime data store with source/status tracking
- Responsive sidebar layout
- Charts, KPI cards, live incident table, and alert panel

## No-Bill Safety

This project does not use Google Maps, Mapbox, paid SMS, paid email APIs, or any billing key.
The map uses Folium with OpenStreetMap tiles. For hackathon/demo usage this is fine, but do not bulk-download or scrape OSM tiles.
SOS email uses a `mailto:` draft so no paid email service is needed.

## Data

Tamil Nadu crime records are stored in `dataset/tamilnadu_crime_10yr.csv`.
The API endpoint is `GET /api/datasets/tamilnadu-crimes`.

Rows marked `pending_source` are intentionally left blank until official NCRB annual values are added.

## VS Code Run Steps

1. Open this folder in VS Code.
2. Open Terminal in VS Code.
3. Run:

```bash
cd backend
pip install -r requirements.txt
python app.py
```

4. Open:

```text
http://localhost:5000
```

## Rebuild Frontend After UI Changes

```bash
cd frontend
npm install
npm run build
cd ../backend
python app.py
```

## GitHub Submit Steps

```bash
git init
git add .
git commit -m "Initial CrimeSense AI hackathon project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/CrimeSense-AI.git
git push -u origin main
```

Before pushing, create an empty GitHub repository named `CrimeSense-AI`, then replace `YOUR_USERNAME` with your GitHub username.
