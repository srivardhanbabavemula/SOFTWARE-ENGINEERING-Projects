# Running this project

## Prerequisites

PHP, MySQL and an isolated local web server.

## Local workflow

Review bank_db.sql and the connection configuration. Create an isolated synthetic database and test customer and staff flows locally.

## Hosting

Public hosting requires remediation of legacy authentication and data handling. The original banking database should stay isolated.

[Verified browser sample](https://portfolio-project-sample-demos.vercel.app/online-banking-system/). To run the same demo locally, run `python -m http.server 8000 --directory hosted` from this project folder and open `http://localhost:8000`.
