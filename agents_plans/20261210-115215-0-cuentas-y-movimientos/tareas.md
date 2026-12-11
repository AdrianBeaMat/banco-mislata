---
description: Alta, consulta, edición y cierre de cuentas bancarias con el detalle de sus movimientos, en memoria, en tres fases (API Java, shared de Angular y features).
---

# Cuentas y movimientos

Una pantalla de inicio en Angular con las cuentas bancarias (número y saldo disponible) y su CRUD, el detalle de cada cuenta con sus movimientos y la ficha de cada movimiento. El back es una API REST en Java con los datos en memoria.

## Intención

El repositorio solo tiene la wiki: no existen `back/` ni `front/`. Se quiere **probar la wiki**, es decir, comprobar que con lo que dice se puede construir una funcionalidad real de principio a fin. Por eso importa tanto que la aplicación funcione como que siga la arquitectura de la wiki al pie de la letra, y que **se anote todo lo que la wiki no diga, diga a medias o contradiga**.

Es solo una prueba: no se sube nada a ningún sitio.

## Contexto

- Arquitectura: `/agents_wiki/comun/arquitectura.md`, `/agents_wiki/back/arquitectura.md`, `/agents_wiki/front/arquitectura.md`, `/agents_wiki/front/dialogos.md` y el tema `/agents_wiki/front/sistema-diseno/TEMA.md`. También los `ADR.md` y `glosario.md` de cada carpeta.
- La máquina tiene Java 21 y Node 24. `mvn` no está en el PATH, así que `back/` lleva el Maven Wrapper (`mvnw`).
- Versiones: Spring Boot 4.2.0, Angular 22 y Angular Material 22.

### Modelo de datos

Lo ha dado el usuario. Estos son todos los módulos, entidades y campos del banco; en este plan **solo se programan `Account` y `Movement`**, del módulo `ledger`.

- **`bank`**: Bank (`id`, `code`, `name`, `own`).
- **`client`**: Client (`id`, `type`, `name`, `document`, `password`, `apiKey`, `apiKeyDate`, `failedAttempts`, `blockDate`, `bankId`).
- **`worker`**: Worker (`id`, `name`, `email`, `password`, `hireDate`, `bankId`).
- **`ledger`**:
  - **Account (`id`, `iban`, `balance`, `closed`, `clientId`)**.
  - **Movement (`id`, `date`, `concept`, `amount`, `balance`, `merchant`, `reference`, `accountId`, `cardId`, `terminalId`, `transferId`)**.
  - Hold (`id`, `operationId`, `date`, `amount`, `fuc`, `terminal`, `merchant`, `reference`, `cardId`, `accountId`).
  - Transfer (`id`, `date`, `recipientName`, `recipientIban`, `amount`, `concept`, `originAccountId`).
- **`payments`**: Card (`id`, `number`, `expiry`, `cvv`, `status`, `dailyLimit`, `requestedLimit`, `requestedLimitDate`, `accountId`), Merchant (`id`, `fuc`, `name`, `deactivated`, `accountId`) y Terminal (`id`, `number`, `merchantId`).

### Contrato REST

JSON; identificadores `UUID`; importes con dos decimales; fechas ISO-8601 en UTC.

| Método y URL | Qué hace | Respuesta |
| --- | --- | --- |
| `GET /api/Account` | Lista las cuentas, también las cerradas | 200, `Account[]` |
| `GET /api/Account/{id}` | Una cuenta | 200 o 404 |
| `POST /api/Account` con `{iban, initialBalance}` | Crea una cuenta abierta | 201 con la cuenta, 400 o 409 |
| `PUT /api/Account/{id}` con `{iban}` | Cambia el IBAN | 200 con la cuenta, 400, 404, o 409 si el IBAN está repetido o la cuenta está cerrada |
| `PUT /api/Account/{id}/close` sin cuerpo | Cierra la cuenta; si ya lo estaba, no cambia nada | 200 con la cuenta o 404 |
| `GET /api/Movement?accountId={id}` | Movimientos de una cuenta, del más reciente al más antiguo | 200 o 404 si no existe la cuenta |
| `GET /api/Movement/{id}` | Un movimiento | 200 o 404 |

- `Account` y `Movement` llevan exactamente los campos del modelo. En `Movement`, `amount` es positivo en un ingreso y negativo en un cargo; `balance` es el saldo que quedó después; y `merchant`, `reference`, `cardId`, `terminalId` y `transferId` son `null` cuando no corresponden.
- Error: `{"mensajes": ["..."]}`, con textos en castellano para enseñar a la persona usuaria.

### Reglas de negocio

- El IBAN es español: `ES` y 22 cifras, con los dígitos de control válidos. Se admiten espacios y minúsculas al escribirlo y se guarda sin espacios y en mayúsculas. No se repite, tampoco con el de una cuenta cerrada (409).
- El saldo inicial es obligatorio, mayor o igual que 0 y con dos decimales como máximo. Si es mayor que 0 crea el movimiento «Saldo inicial»; si es 0, la cuenta empieza sin movimientos.
- El saldo no se edita: es siempre la suma de los importes de los movimientos.
- Una cuenta no se borra: se cierra. La cuenta cerrada sigue en la lista, conserva su saldo y sus movimientos, no se puede editar y no se puede volver a abrir.
- `clientId`: sin login ni módulo `client`, todas las cuentas son de una misma persona cliente de ejemplo, con un identificador fijo que pone el back. La API no lo recibe.
- Al arrancar hay tres cuentas de ejemplo, una de ellas cerrada, con varios movimientos: alguno de tarjeta (con `merchant`, `reference`, `cardId` y `terminalId`) y alguno de transferencia (con `transferId`). Los identificadores de tarjeta, terminal y transferencia son de ejemplo: esas entidades no existen todavía.

### Nombres

El modelo está en inglés, así que los nombres del dominio van en inglés en el código del back y del front (`ledger`, `Account`, `Movement`, `iban`, `balance`) y las demás partes del nombre siguen la wiki: `AccountController`, `api/account/account-api.ts`, `features/account/paginas/account-listado/`, `mlt-movement-tabla`, `dialogo-movement-ficha`. Los textos de la pantalla y las URL del front (`/cuentas`) van en castellano.

## Fases

1. [Fase 1 · API en Java](tareas-001.md): deja `back/` con los endpoints y sus tests en verde.
2. [Fase 2 · Shared de Angular](tareas-002.md): deja `front/` con el sistema de diseño, los componentes de `shared/` y el marco, compilando y con sus tests en verde.
3. [Fase 3 · Features de cuentas y movimientos](tareas-003.md): deja la aplicación completa y usable contra la API.

## Decisiones

Tomadas por el usuario:

- **Todo en memoria, sin base de datos**: los datos se pierden al parar el back.
- **Sin login**: la pantalla de inicio se abre directamente.
- **El saldo solo se pone al crear la cuenta**: así cuadra siempre con los movimientos.
- **De todo el modelo, solo se programan `Account` y `Movement`**.
- **«Borrar» una cuenta es cerrarla** (`closed`): conserva sus movimientos.
- **Nada sale de la máquina**: sin issues, ramas, commits ni push.

Propuestas al escribir el plan para cubrir huecos de la wiki:

- **Las cuentas y los movimientos van juntos en el módulo `ledger`**, como dice el modelo, con `AccountController` y `MovementController`: un movimiento no existe sin su cuenta y dos módulos se necesitarían mutuamente, lo que sería un ciclo. Ya está en la wiki como ADR-04 del back; hay que ponerlo al día.
- **Las lecturas devuelven `httpResource` y las escrituras `Promise`**, con `HttpClient` y `firstValueFrom`: `httpResource` lanza la petición de forma reactiva y puede cancelarla, lo que no sirve para crear, cambiar o borrar. Candidata a ADR en `/agents_wiki/front/ADR.md`.
- **El detalle de la cuenta es una página de `features/account`** que usa `mlt-movement-tabla` y `DialogoMovementFicha` de `features/movement`. Los movimientos no tienen opción de menú: se llega a ellos desde su cuenta.

## Documentación

- Fase 1: `back/arquitectura.md` (paquete base y módulo reales, persistencia en memoria, formato de los errores), ADR del módulo único, y las páginas nuevas `dominio/cuenta.md` y `dominio/movimiento.md` con su glosario si hace falta. Cómo compilar y arrancar el back, en `comun/compilar-y-arrancar.md`.
- Tras pasar la API al modelo definitivo: las mismas páginas de la fase 1, con `ledger`, `Account`, `Movement`, el cierre de cuentas y la regla de los nombres.
- Fase 2: `comun/compilar-y-arrancar.md` con el front, y las páginas del front y del sistema de diseño solo en lo que el código real las contradiga o complete.
- Fase 3: ADR de lecturas y escrituras, y `front/arquitectura.md` y `comun/arquitectura.md` con esa regla.
- `index.md`, al día en cada fase.

## Dudas pendientes

Ninguna.

## Descartado

- **Borrar del todo una cuenta**: el modelo tiene `closed`, y borrarla haría perder sus movimientos.
- **Dos módulos, uno de cuentas y otro de movimientos**: se necesitan mutuamente y Spring Modulith rechaza los ciclos.
- **Editar el saldo a mano**: dejaría de cuadrar con los movimientos.
- **Simular los datos en el front**: se pide una API en Java; la memoria es la del back.

## Fuera de alcance

- Login, sesión, guards e interceptor de `core/auth`.
- Crear, cambiar o borrar movimientos a mano, y las transferencias.
- Base de datos.
- `Hold`, `Transfer` y los módulos `bank`, `client`, `worker` y `payments`.
- Volver a abrir una cuenta cerrada.
- Los tests de API y E2E de `tests/` con Playwright.
- Issues, ramas, commits, push y despliegue.
