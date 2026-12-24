# Architecture

Telecom churn prediction notebook.

```mermaid
flowchart LR
    E1["Customer features"]
    E2["preprocessing"]
    E3["classifier"]
    E4["churn result"]
    E1 --> E2 --> E3 --> E4
```

## Hosting requirements

A hosted prediction demo needs a reviewed model and approved synthetic input.
