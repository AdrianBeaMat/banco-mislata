---
description: Módulos del back, sus fronteras y reglas de dependencia
---

# Arquitectura del back

Monolito modular en Spring Boot con dos piezas: `modules/`, donde vive el negocio, y `web/`, por
donde entra todo. La visión global está en `../comun/arquitectura.md`, todavía sin escribir.

## Módulos

| Módulo | Qué hace | Qué expone a los otros módulos |
| --- | --- | --- |
| `bank` | Bancos de la clase: el propio y los de la lista de otros bancos. | Un banco por `id` y por el código del IBAN de destino —o nada, si no está en la lista— y el código del banco propio. |
| `client` | Clientes particulares y empresas, con sus datos, credenciales y API key. | Nada: solo lo usa `web`. |
| `worker` | Empleados del banco, con sus datos y credenciales. | Nada: solo lo usa `web`. |
| `ledger` | Cuentas, movimientos, retenciones y transferencias. | Disponible, gasto diario por tarjeta, alta de retención, retención a cargo y abono al comercio. |
| `payments` | Tarjetas, comercios y terminales; cobros con tarjeta. | Nada: solo lo usa `web`. |

`web` usa la API de todos; en la tabla solo está lo que se usan entre módulos.

## Dependencias entre módulos

- `client` → `bank`: resuelve su banco propio.
- `worker` → `bank`: resuelve su banco propio.
- `ledger` → `bank`: decide si la transferencia es del propio banco o de otro.
- `payments` → `bank`: el código del banco propio forma los cuatro primeros dígitos del FUC.
- `payments` → `ledger`: disponible, gasto diario por tarjeta, alta de retención, retención a cargo y abono al comercio.
- `ledger` no usa a `payments`: los ids de tarjeta y terminal los resuelve `web` al montar la pantalla.
- `bank` es el único módulo del que dependen todos los demás.
- `client`, `worker` y `payments` no los usa ningún módulo: solo `web`.

## Fronteras entre módulos

- Un módulo solo importa de otro su API pública y sus DTO públicos, en `external/`; nunca su `internal/`.
- Un módulo no lee ni escribe las tablas de otro: pide los datos por la API del módulo dueño.
- Entre módulos se guarda el `id`, y la base de datos tiene su clave ajena: es una garantía de integridad, no un atajo para consultar.
- No hay relaciones JPA entre módulos: el campo es un `Long`, no una asociación.
- Los datos cruzan como DTO, nunca como entidades ni modelos de `domain`.
- El histórico copia lo que no debe cambiar aunque el original cambie: el nombre del comercio en el movimiento.
- Si un módulo necesita algo que otro no expone, se amplía la API del dueño; no se importa su repositorio ni su entidad.
- PENDIENTE: decidir si existe un conjunto de tipos comunes y dónde vive.

## Capas de un módulo

```text
modules/
└── <modulo>/
    ├── external/          API pública y DTO públicos
    └── internal/
        ├── application/
        ├── controller/    vacía: la entrada está en `web/`
        ├── domain/
        └── persistence/
```

- `application` depende de `domain`, y `persistence` depende de `domain` e implementa sus interfaces de repositorio: inversión de dependencias.
- `domain` no depende de nadie y contiene modelos, excepciones, interfaces de repositorio y servicios de negocio.
- `application` orquesta casos de uso y transforma con mappers; no tiene lógica de negocio.
- Nadie depende de `persistence`, salvo la configuración de Spring.
- La API pública se implementa en `internal/application/module-implementation/` y delega en un caso de uso.
- La carpeta `controller/` existe porque la exige `k-back-modules`, pero no lleva código: ninguna petición entra por un módulo.
- Dentro de un módulo no se añaden capas ni carpetas fuera de estas.
- El detalle de cada capa está en `k-back-modules`, `k-back-domain`, `k-back-application` y `k-back-persistence`.

## Capa web

No es un módulo de negocio: es la única puerta de entrada. Depende de todos los módulos y ningún
módulo depende de ella. No tiene tablas ni entidades, y no guarda reglas de negocio: compone y
comprueba permisos.

```text
web/
├── clientarea/     endpoints de la banca online
├── backoffice/     endpoints del panel
├── api/            API de máquina: VISA y empresas
├── messaging/      listeners de colas y publicador
└── security/       login, JWT corto y permisos por zona
```

- `clientarea` y `backoffice` sirven las pantallas de la SPA. Montan lo que cruza módulos: piden el DTO a cada uno y componen la respuesta, como el detalle de la cuenta, que junta `ledger` y `payments`.
- `api` atiende a VISA y a las empresas con la cabecera `X-API-Key`: autentica la clave contra `client`. VISA es una empresa sembrada, con su CIF en configuración, y sus rutas solo aceptan esa clave. En las rutas de empresa pasa el `clienteId` al módulo, que comprueba que la cuenta es suya.
- `messaging` lee `banco.tarjeta.cargo.{banco}`, `banco.comercio.abono.{banco}` y `banco.transferencia.orden.{banco}`, y publica en `banco.transferencia.orden.{otroBanco}` y `comercio.transferencia.recibida.{CIF}`. Al avisar a una empresa resuelve su CIF con `client`.
- `security` autentica, emite un JWT de vida corta y comprueba el rol de la zona: cliente en `clientarea`, trabajador en `backoffice`, ninguno en `api`.
- La propiedad de una cuenta la comprueba `ledger`, que es quien la conoce; la de una tarjeta o un comercio, `web`, mirando que la cuenta esté entre las del cliente.
- Cada zona HTTP sigue la estructura de `controller` de la skill: `controllers/`, `dto/`, `mappers/` y `excepciones/`.

## Persistencia

Una sola base de datos relacional, con las tablas agrupadas por módulo. Cada módulo escribe solo
las suyas y pide los datos ajenos por la API del dueño.

- Las claves ajenas que cruzan módulos existen, pero no hay relaciones JPA: se guarda el `id`.
- Nada se borra de verdad: la cuenta se cierra, la tarjeta se cancela, el cliente no se da de baja y el banco propio no se borra. Por eso las claves ajenas no arrastran borrados.
- La implementación es JPA con Hibernate y las migraciones se gestionan con Flyway.
- Flyway no entiende de módulos: es una sola secuencia y el orden lo marca la clave ajena, no el módulo. `movimiento` necesita `tarjeta`, que es de `payments`.
- El porqué de JPA y de Flyway está en ADR-02 y ADR-03 de `ADR.md`.

## Fuera del back

- Front: una SPA que consume `web/clientarea` y `web/backoffice` y nunca accede a la base de datos; el contrato va en `../comun/api.md`, todavía sin escribir.
- VISA, otros bancos y las empresas: entran por `web/api` y por las colas de `web/messaging`; el detalle de rutas y mensajes va en `integraciones.md`, todavía sin escribir.

## Pendiente

- `comun/arquitectura.md` y `comun/api.md`.
- `integraciones.md`, con las rutas y los mensajes.
- Los tipos comunes: si existen y dónde viven.
- Alinear `k-back-modules`, `k-back-controller` y `controller.md`, que hoy describen un `controller` dentro del módulo y no conocen `web/`.
