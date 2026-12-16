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
        │   │   │   ├── request/
        │   │   │   └── response/
        │   │   └── mapper/
        │   │       └── <Entidad>DomainMapper
        │   └── module-implementation/
        │       └── <NombreModulo>ApiImpl
        ├── controller/
        ├── domain/
        └── persistence/
```

`usecase/dto/` es el contrato del caso de uso, no de una capa:

- `request/` y `response/` son lo que entra y sale de `UseCase.execute`.
- Los usan `controller` y `module-implementation`; `domain` no consume DTO, trabaja con modelos.
- No existen subcarpetas `controllerdto/` ni `domaindto/`: con un único DTO no hay fronteras internas que separar.
- Si el modelo de dominio y el DTO no coinciden, la diferencia la resuelve el mapper de `usecase/mapper/`.
- `controller` mantiene sus propios DTO HTTP en `controller/dto/` y su mapper en `controller/mappers/`; el DTO del caso de uso no es el contrato HTTP.
