# Running this project

## Prerequisites

Compatible database/reporting environment and an approved data fixture.

## Local workflow

Review Healthcare.sql and validate the source schema with synthetic records before running KPI queries.

## Hosting

Avoid publishing healthcare records. Use an approved synthetic fixture.

[Healthcare KPI SQL and reporting assets](https://healthcare-kpi-dashboard.vercel.app/). To run the same demo locally, run `python -m http.server 8000 --directory hosted` from this project folder and open `http://localhost:8000`.
