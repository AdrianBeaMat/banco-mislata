---
description: Estructura de carpetas de la capa persistence de un módulo del back, el esquema que la sostiene y su estado actual
---

# Capa persistence

Estructura definida en la skill `k-back-persistence`:

```text
persistence/                      acceso a los datos
│
├── repository/
│   ├── impl/
│   │   └── BookRepositoryImpl    (clase)
│   │
│   └── mapper/
│       └── BookMapper            (clase)
│
└── dao/
    ├── BookDao                   (interfaz)
    │
    ├── impl/
    │   ├── jpa/
    │   │   └── BookDaoJpaImpl    (clase)
    │   │
    │   └── jdbc/
    │       └── BookDaoJdbcImpl   (clase)
    │
    └── entity/
        ├── BookEntity            (clase)
        ├── AuthorEntity          (clase)
        └── PublisherEntity       (clase)
```

- `dao/`: interfaces `<Entidad>Dao` con el contrato técnico de acceso a datos. El resto de capas las usa solo por sus interfaces, nunca por sus `impl`.
- `dao/impl/jpa|jdbc/`: implementación técnica real del DAO, en la tecnología elegida para el proyecto (una sola, la decide el usuario); la otra carpeta existe y queda vacía.
- `dao/entity/`: entidades `<Entidad>Entity`, la representación de la fila. En JPA llevan las anotaciones de mapeo; en JDBC representan la fila sin anotaciones. No salen de persistence.
- `repository/impl/`: implementa las interfaces de repositorio de `domain`, delega el acceso en los DAO y convierte con los mappers. No se especializa por tecnología.
- `repository/mapper/`: mappers `<Entidad>Mapper` que convierten entidad ↔ modelo de `domain`. Es el único lugar de la capa donde se hace esa conversión.
- Ni los DAO ni los mappers ni los `RepositoryImpl` contienen lógica de negocio: esa vive en `domain`.

## El esquema que la sostiene

El esquema lo versiona Flyway en `back/src/main/resources/db/migration/` y Hibernate solo lo
valida (ADR-02 y ADR-03 de `ADR.md`). Hoy hay cuatro migraciones:

| Migración | Qué hace |
| --- | --- |
| `V1__tablas_cuenta_y_tarjeta.sql` | Crea `cuenta` (con el IBAN único) y `tarjeta` (con la clave ajena `fk_tarjeta_cuenta`). |
| `V2__datos_iniciales.sql` | Siembra la cuenta 1 y su tarjeta 1. |
| `V3__cliente_y_alias_y_movimientos.sql` | Crea `cliente` (`nombre`, `tipo`); añade a `cuenta` las columnas `alias` y `cliente_id` (clave ajena `fk_cuenta_cliente` e índice `idx_cuenta_cliente`); crea `movimiento`, con las claves ajenas `fk_movimiento_cuenta` y `fk_movimiento_tarjeta` y el índice `idx_movimiento_cuenta`. |
| `V4__datos_iniciales_conexion.sql` | Siembra el cliente 1 y completa los datos de la conexión con el front: alias y cliente de las dos cuentas, las tarjetas 2 y 3 y seis movimientos, tres por cuenta, con la `fecha` ascendente y el `saldo_resultante` descendente coherentes. |

## La persistence con código hoy

Dos módulos tienen código: `ledger`, con la cuenta y su libro de movimientos, y `payments`, con
la tarjeta.

- `dao/entity/`: en `ledger`, `CuentaEntity` —con `alias` y `clienteId` junto a sus datos— y
  `MovimientoEntity`, la fila de `movimiento`: fecha, concepto, importe, saldo resultante y tipo,
  más el origen (`comercio` y `referencia` si viene de tarjeta, `destinatario` e `ibanDestino` si
  es una transferencia). En `payments`, `TarjetaEntity`. Los ids que cruzan agregados y módulos
  son `Long` planos, sin relaciones JPA (ADR-05).
- `dao/` y `dao/impl/jpa/`: `CuentaDao.buscarPorId` y `CuentaDao.buscarPorCliente` (las cuentas de
  un cliente, ordenadas por `id` ascendente), `MovimientoDao.buscarPorCuenta` (los movimientos de
  una cuenta ordenados por `fecha` ascendente, del más antiguo al más reciente) y
  `TarjetaDao.buscarPorCuenta`, todas con JPQL sobre el `EntityManager`, sin Spring Data.
- `repository/impl/`: `CuentaRepositoryImpl`, `MovimientoRepositoryImpl` y `TarjetaRepositoryImpl`
  implementan las interfaces de repositorio de `domain`, convirtiendo lo que devuelve el DAO con
  los mappers.
- `repository/mapper/`: `CuentaMapper` —mapea también `alias` y `clienteId`—, `MovimientoMapper` y
  `TarjetaMapper`, siempre campo a campo.
- En `domain`, los servicios exponen las operaciones que consumen los casos de uso de
  application: `CuentaService.obtenerCuenta` alimenta el detalle de la cuenta,
  `CuentaService.listarPorCliente` el listado por cliente y `MovimientoService.obtenerPorCuenta`
  (con su impl) trae los movimientos del detalle.
