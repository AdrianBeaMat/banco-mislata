---
description: Módulos del back, sus fronteras y reglas de dependencia
---

# Arquitectura del back

Monolito modular en Spring Boot: todo vive en `modules/`, donde cada módulo guarda su negocio, su
entrada HTTP y su API externa para los demás. La visión global está en `../comun/arquitectura.md`.

## Módulos

| Módulo | Qué hace | Qué expone a los otros módulos |
| --- | --- | --- |
| `bank` | Bancos de la clase: el propio y los de la lista de otros bancos. | Un banco por `id` y por el código del IBAN de destino —o nada, si no está en la lista— y el código del banco propio. |
| `client` | Clientes particulares y empresas, con sus datos, credenciales y API key. | Nada. |
| `worker` | Empleados del banco, con sus datos y credenciales. | Nada. |
| `ledger` | Cuentas, movimientos, retenciones y transferencias. | Disponible, gasto diario por tarjeta, alta de retención, retención a cargo y abono al comercio. |
| `payments` | Tarjetas, comercios y terminales; cobros con tarjeta. | Tarjeta y terminal por `id`, para que `ledger` componga el detalle de la cuenta. |

## Dependencias entre módulos

- `client` → `bank`: resuelve su banco propio.
- `worker` → `bank`: resuelve su banco propio.
- `ledger` → `bank`: decide si la transferencia es del propio banco o de otro.
- `payments` → `bank`: el código del banco propio forma los cuatro primeros dígitos del FUC.
- `payments` → `ledger`: disponible, gasto diario por tarjeta, alta de retención, retención a cargo y abono al comercio.
- `ledger` → `payments`: compone el detalle de la cuenta con la tarjeta y el terminal de su API externa.
- `bank` es el único módulo del que dependen todos los demás.
- `client` y `worker` no los usa ningún módulo: entran solo por su propio `controller`.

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
        ├── controller/    entrada HTTP del módulo
        ├── domain/
        └── persistence/
```

- `application` depende de `domain`, y `persistence` depende de `domain` e implementa sus interfaces de repositorio: inversión de dependencias.
- `domain` no depende de nadie y contiene modelos, excepciones, interfaces de repositorio y servicios de negocio.
- `application` orquesta casos de uso y transforma con mappers; no tiene lógica de negocio.
- Nadie depende de `persistence`, salvo la configuración de Spring.
- La API pública se implementa en `internal/application/module-implementation/` y delega en un caso de uso.
- `controller/` es la única entrada HTTP del módulo y sigue la estructura de `k-back-controller`.
- Dentro de un módulo no se añaden capas ni carpetas fuera de estas.
- El detalle de cada capa está en `k-back-modules`, `k-back-controller`, `k-back-domain`, `k-back-application` y `k-back-persistence`.

## Persistencia

Una sola base de datos relacional, con las tablas agrupadas por módulo. Cada módulo escribe solo
las suyas y pide los datos ajenos por la API del dueño.

- Las claves ajenas que cruzan módulos existen, pero no hay relaciones JPA: se guarda el `id`.
- Nada se borra de verdad: la cuenta se cierra, la tarjeta se cancela, el cliente no se da de baja y el banco propio no se borra. Por eso las claves ajenas no arrastran borrados.
- La implementación es JPA con Hibernate y las migraciones se gestionan con Flyway.
- Flyway no entiende de módulos: es una sola secuencia y el orden lo marca la clave ajena, no el módulo. `movimiento` necesita `tarjeta`, que es de `payments`.
- El porqué de JPA y de Flyway está en ADR-02 y ADR-03 de `ADR.md`.

## Fuera del back

- Front: una SPA que consume los `controller` de los módulos y nunca accede a la base de datos; el contrato va en `../comun/api.md`.
- VISA, otros bancos y las empresas: entran por los `controller` de los módulos y por las colas; el detalle de rutas y mensajes va en `integraciones.md`, todavía sin escribir.

## Pendiente

- `integraciones.md`, con las rutas y los mensajes.
- Los tipos comunes: si existen y dónde viven.
- Dónde viven los listeners de colas dentro de la estructura del módulo.
- La seguridad: login, JWT corto, API key de VISA y empresas, permisos por zona y la comprobación de la propiedad de tarjeta y comercio.
