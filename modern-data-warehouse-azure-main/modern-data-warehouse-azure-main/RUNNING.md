# Running this project

## Prerequisites

Azure Data Factory, storage and Synapse access.

## Local workflow

Review the connection and deployment settings in the original README before running the SQL assets under synapse/sql.

## Hosting

Live deployment needs an authorized Azure subscription and a sample data source.

[Verified browser sample](https://portfolio-project-sample-demos.vercel.app/modern-data-warehouse-azure/). To run the same demo locally, run `python -m http.server 8000 --directory hosted` from this project folder and open `http://localhost:8000`.
