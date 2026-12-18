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

## La application con código hoy

Un módulo con casos de uso, los de `ledger`: dos consultas de cuenta, ambas `UseCase<Request,
Response>` tipadas y registradas como `@Component` con su qualifier, que es como las inyecta el
controller.

- `ObtenerListadoCuentasUseCaseImpl` (`obtenerListadoCuentasUseCase`) compone el listado de las
  cuentas de un cliente para `GET /cuentas?clienteId`: las cuentas las trae
  `CuentaService.listarPorCliente` y, para cada una, las tarjetas con `PaymentsApi.tarjetasDeCuenta`
  (la API externa de `payments`). Que el cliente no tenga cuentas es una lista vacía, no un error.
  Su salida, `ObtenerListadoCuentasResponse`, es la lista de resúmenes: `id`, `alias`, `iban`,
  `saldo`, `disponible`, `cerrada` y `tarjetas`.
- `ObtenerDetalleCuentaUseCaseImpl` (`obtenerDetalleCuentaUseCase`) compone el detalle de una
  cuenta para `GET /cuentas/{id}`: `CuentaService.obtenerCuenta`, los movimientos con
  `MovimientoService.obtenerPorCuenta` (ordenados por `fecha`, del más antiguo al más reciente) y
  las tarjetas con `PaymentsApi.tarjetasDeCuenta`. Su salida, `ObtenerDetalleCuentaResponse`, lleva
  los mismos campos que el resumen más los `movimientos`: `fecha`, `concepto`, `importe`,
  `saldoResultante`, `tipo` (`INGRESO` o `GASTO`) y el origen, que solo llevan algunos
  (`tarjetaId`, `comercio` y `referencia` si viene de tarjeta; `destinatario` e `ibanDestino` si es
  una transferencia).
- `CuentaDomainMapper` convierte campo a campo el modelo de `domain`, sus movimientos y las
  tarjetas del contrato de `payments` (`TarjetaResponse`) en las salidas de los dos casos de uso:
  `aResponse` para el detalle y `aResumen` para cada cuenta del listado.
- `LedgerApiImpl`, la implementación de la interfaz de módulo, todavía sin operaciones: cada una
  nueva delegará en un caso de uso.
