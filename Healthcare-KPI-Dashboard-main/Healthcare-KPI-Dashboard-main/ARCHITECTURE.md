# Architecture

Healthcare KPI SQL and reporting assets.

```mermaid
flowchart LR
    E1["Healthcare sample data"]
    E2["SQL aggregations"]
    E3["KPI report"]
    E1 --> E2 --> E3
```

## Hosting requirements

Avoid publishing healthcare records. Use an approved synthetic fixture.
