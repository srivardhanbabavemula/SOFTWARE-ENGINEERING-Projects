# Running this project

## Prerequisites

Compatible database/reporting environment and an approved data fixture.

## Local workflow

Review Healthcare.sql and validate the source schema with synthetic records before running KPI queries.

## Hosting

Avoid publishing healthcare records. Use an approved synthetic fixture.

[Verified browser sample](https://portfolio-project-sample-demos.vercel.app/healthcare-kpi-dashboard/). To run the same demo locally, run `python -m http.server 8000 --directory hosted` from this project folder and open `http://localhost:8000`.
