# Architecture

PHP and MySQL banking demonstration.

```mermaid
flowchart LR
    E1["Browser"]
    E2["PHP role-specific application"]
    E3["MySQL schema"]
    E1 --> E2 --> E3
```

## Hosting requirements

Public hosting requires remediation of legacy authentication and data handling. The original banking database should stay isolated.
