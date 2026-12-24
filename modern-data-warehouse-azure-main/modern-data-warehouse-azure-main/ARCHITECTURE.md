# Architecture

Azure warehouse implementation assets.

```mermaid
flowchart LR
    E1["Source storage"]
    E2["Data Factory orchestration"]
    E3["Synapse dimensions and facts"]
    E1 --> E2 --> E3
```

## Hosting requirements

Live deployment needs an authorized Azure subscription and a sample data source.
