---
description: Estructura de carpetas de la capa application de un módulo del back
---

# Capa application

Estructura definida en la skill `k-back-application`:

```text
modules/
└── <nombre-modulo>/
    ├── external/
    │   ├── <NombreModulo>Api              (interfaz de módulo)
    │   └── dto/                           (solo si el contrato entre módulos lo necesita)
    │       ├── request/
    │       └── response/
    └── internal/
        ├── application/
        │   ├── usecase/
        │   │   ├── interfaz/
        │   │   │   └── UseCase<IN, OUT>
        │   │   ├── impl/
        │   │   │   └── <Accion><Entidad>UseCaseImpl
        │   │   ├── dto/
        │   │   │   ├── controllerDTO/
        │   │   │   │   ├── request/
        │   │   │   │   └── response/
        │   │   │   └── domainDTO/
        │   │   │       ├── request/
        │   │   │       └── response/
        │   │   └── mapper/
        │   │       ├── <Entidad>ControllerMapper
        │   │       └── <Entidad>DomainMapper
        │   └── module-implementation/
        │       └── <NombreModulo>ApiImpl
        ├── controller/
        ├── domain/
        └── persistence/
```
