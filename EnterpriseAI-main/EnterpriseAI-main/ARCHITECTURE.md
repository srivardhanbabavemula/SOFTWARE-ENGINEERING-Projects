# Architecture

Desktop intent chatbot.

```mermaid
flowchart LR
    E1["Intent examples"]
    E2["classifier training"]
    E3["saved artifacts"]
    E4["desktop chatbot"]
    E1 --> E2 --> E3 --> E4
```

## Hosting requirements

Host inference behind a web adapter if the trained artifacts and input contract are available.
