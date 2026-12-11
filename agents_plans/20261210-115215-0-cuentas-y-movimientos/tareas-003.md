---
description: Servicios de api, inicio con la gestión de cuentas, detalle con los movimientos y ficha de cada movimiento.
---

# Fase 3 · Features de cuentas y movimientos

Deja la aplicación completa: inicio para ver, crear, editar y cerrar cuentas, detalle de la cuenta con sus movimientos y ficha de cada movimiento.

- [✅] Crear `api/` y la feature de movimientos, con sus tests.
  - `api/api.ts` (`API_BASE_URL`, `apiUrl()` y `mensajesError()`), `api/account/` y `api/movement/`, con sus modelos. Lecturas con `httpResource`; escrituras con `Promise`.
  - `features/movement/componentes/movement-tabla/` (`mlt-movement-tabla`): fecha, concepto e importe, con ingresos y cargos distinguibles no solo por el color; avisa de la fila pulsada.
  - `features/movement/dialogos/dialogo-movement-ficha/`, con su servicio: fecha, concepto, tipo, importe y saldo posterior, y además comercio, referencia e identificadores de tarjeta, terminal y transferencia solo si el movimiento los tiene.
  - Hecho cuando `npx ng build` y `npx ng test --watch=false` acaban en verde.
- [✅] Crear la feature de cuentas (`features/account/`) con sus rutas y tests.
  - `/cuentas`, la pantalla de inicio: cada cuenta con su IBAN (en grupos de cuatro) y su saldo disponible, y los botones «Ver detalle», «Editar», «Cerrar» y «Nueva cuenta». Las cerradas se ven marcadas con texto y solo tienen «Ver detalle». Aviso cuando no hay ninguna.
  - `/cuentas/nueva` y `/cuentas/:id/editar`: el mismo formulario; el saldo inicial solo al crear. Enseña los errores de la API. Una cuenta cerrada no se puede editar aunque se entre por la URL.
  - `/cuentas/:id`: el detalle, con los datos de la cuenta y sus movimientos. Al pulsar un movimiento se abre su ficha.
  - Cerrar pide confirmación con `DialogoConfirmarService` y recarga el listado.
  - Hecho cuando `npx ng build` y `npx ng test --watch=false` acaban en verde.
- [✅] Comprobar la fase: `./mvnw package` en `back/`, `npx ng build` y `npx ng test --watch=false` en `front/`, todo en verde; y con el back y `ng serve` arrancados, que `http://localhost:4200/api/Account` responde con las cuentas por el proxy. Parar los dos al acabar.
