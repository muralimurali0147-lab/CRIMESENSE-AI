# Data Sources

The app stores Tamil Nadu crime records in `dataset/tamilnadu_crime_10yr.csv`.
The current hackathon dataset is intentionally scoped to 2023-2026 only.

## Current Source Status

- Verified public records are marked `verified_public`.
- Missing official NCRB annual totals are marked `pending_source` instead of being guessed.
- 2025 and 2026 planning rows are marked `demo_projection`.
- Dashboard and analytics use verified rows where values are available.

## Source Links

- NCRB official site: https://www.ncrb.gov.in/
- Crime in India public state table: https://en.wikipedia.org/wiki/Crime_in_India
- Indian states and union territories by crime rate: https://en.wikipedia.org/wiki/List_of_states_and_union_territories_of_India_by_crime_rate
- Tamil Nadu cybercrime report citing NCRB: https://timesofindia.indiatimes.com/city/chennai/cybercrime-in-tn-cases-tripled-in-2022-24/articleshow/130920966.cms
- Senior citizen crime report citing NCRB: https://timesofindia.indiatimes.com/city/chennai/tn-reports-4th-highest-no-of-crimes-against-senior-citizens/articleshow/124243331.cms
- Scheduled Castes crime report citing NCRB: https://timesofindia.indiatimes.com/city/chennai/crimes-against-dalits-up-in-tamil-nadu-vck-mp-cites-data/articleshow/125447190.cms
