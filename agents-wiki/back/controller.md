---
description: Estructura de carpetas de la capa controller de un módulo del back
---

# Capa controller

Estructura definida en la skill `k-back-controller`:

```text
controller/
│
├── excepciones/
│
├── dto/
│   ├── request/
│   └── response/
│
├── mappers/
│
└── controllers/
```

## La controller con código hoy

Un módulo con entrada HTTP, `ledger`, con su `CuentaController` y las dos lecturas de cuenta que
consume el front.

- `GET /cuentas` recibe el parámetro `clienteId` (`@RequestParam`) y responde la lista de
  resúmenes `CuentaResumenResponse`: `id`, `alias`, `iban`, `saldo`, `disponible`, `cerrada` y
  `tarjetas`. `GET /cuentas/{id}` responde el detalle `CuentaDetalleResponse`, con los mismos
  campos más `movimientos`. El contrato de ambos va en `../comun/api.md`.
- Cada endpoint delega en su caso de uso a través de la interfaz `UseCase<IN, OUT>`, inyectada por
  constructor y resuelta con `@Qualifier` (`obtenerListadoCuentasUseCase` y
  `obtenerDetalleCuentaUseCase`): el controller no conoce las impl.
- `CuentaHttpMapper` convierte campo a campo la salida de los casos de uso en los DTO HTTP; el DTO
  del caso de uso no es el contrato HTTP.
- En `excepciones/`, `GlobalExceptionHandler` (`@RestControllerAdvice`) traduce las excepciones de
  `domain` sin que el controller las capture: `CuentaNoEncontradaException` → 404 con
  `{"mensaje": "La cuenta 999 no existe"}`; cualquier otro error → 500 con
  `{"mensaje": "Error interno del servidor"}`.
