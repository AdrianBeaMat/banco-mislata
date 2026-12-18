---
description: Decisiones del back y las alternativas que se descartaron
---

# Decisiones del back

Solo está lo que no se deduce del código: cada apartado tuvo una elección de verdad y una
alternativa razonable que se descartó. Si una decisión cambia, se reescribe su apartado; si deja
de valer, se quita. Los números no se reutilizan.

## ADR-01 — El back se divide en cinco módulos por área de negocio

**Contexto.** El enunciado tiene diez entidades y hay que decidir dónde va cada una.

**Decisión.** Cinco módulos —`bank`, `client`, `worker`, `ledger` y `payments`— agrupados por área
de negocio: identidad (`client`, `worker`), dinero (`ledger`), cobros (`payments`) y el banco
(`bank`).

**Alternativas descartadas.**

- *Un módulo por entidad.* Diez módulos, casi todos con una API de una o dos operaciones, y más
  dependencias que negocio.
- *Módulos por capa técnica.* Un cambio de negocio obliga a tocar tres módulos y no queda claro
  dónde vive cada regla.
- *Un solo módulo.* No hay frontera que defender y el código se mezcla.

**Consecuencias.** `ledger` y `payments` agrupan varias entidades y son los dos módulos grandes;
`bank` lo necesita todo el mundo y por eso solo expone consultas. La frontera no la impone el
compilador: son paquetes del mismo artefacto, así que se vigila en revisión o con tests de
arquitectura.

## ADR-02 — La persistencia es JPA con Hibernate

**Contexto.** `k-back-persistence` obliga a elegir una tecnología por proyecto y no deja que la
decida el agente.

**Decisión.** JPA con Hibernate, con `dao/impl/jpa` como única implementación.

**Alternativas descartadas.**

- *JDBC.* Control total del SQL, pero el CRUD y el mapeo se escriben a mano en cada tabla.
- *Las dos a la vez.* Dos caminos para lo mismo y dos formas de leer los mismos datos.

**Consecuencias.** `dao/impl/jdbc` queda vacía; las consultas dentro de un módulo salen sin SQL,
pero entre módulos no hay atajo: se pide por la API. Además, las claves ajenas entre módulos se
mapean como `Long` y no como `@ManyToOne` (ADR-05), así que no hay navegación por objetos de un
módulo a otro.

## ADR-03 — El esquema lo versiona Flyway

**Contexto.** Hibernate puede crear y actualizar el esquema solo.

**Decisión.** Migraciones SQL versionadas con Flyway; Hibernate no toca el esquema, solo lo
comprueba.

**Alternativas descartadas.**

- *`ddl-auto: update`.* No es reproducible, no renombra ni borra, y el esquema acaba dependiendo
  de la versión de Hibernate.
- *`create-drop`.* Cada arranque deja la base vacía.

**Consecuencias.** Un cambio de entidad no es un cambio de esquema: hay que escribir su migración.
El orden lo manda la clave ajena, no el módulo, así que `movimiento` (de `ledger`) necesita que
exista `tarjeta` (de `payments`).

## ADR-04 — La entrada HTTP vive en el `controller` de cada módulo

**Contexto.** Las pantallas cruzan módulos (el detalle de la cuenta junta `ledger` y `payments`) y
VISA o las empresas no se autentican con sesión, sino con una API key. Hay que decidir dónde vive
la entrada.

**Decisión.** Cada módulo expone sus endpoints en su `internal/controller/`, con la estructura de
`k-back-controller`. Lo que cruza módulos lo compone el módulo dueño con la API externa del otro:
el detalle de la cuenta lo monta `ledger` pidiendo a `payments` la tarjeta y el terminal.

**Alternativas descartadas.**

- *Una sola capa de entrada, `web/`.* Fue la decisión anterior: cinco zonas —`clientarea`,
  `backoffice`, `api`, `messaging` y `security`— y módulos sin `controller` con código. Duplicaba
  la frontera, dejaba la entrada fuera de la estructura de `k-back-modules` y obligaba a alinear
  las skills con una pieza que no contemplaban.
- *Repartidos: el módulo para lo suyo y una capa aparte para lo compuesto.* Dos sitios y, en cada
  endpoint, la duda de dónde va.
- *Un BFF aparte.* Otro despliegue y otra autenticación para el mismo monolito.

**Consecuencias.** Cada módulo protege lo suyo y no hay una pieza central que crezca sin control.
Un módulo se puede usar desde cualquier entrada: una pantalla, una cola o un test. Queda sin
decidir dónde viven los listeners de colas y la seguridad.

## ADR-05 — Las claves ajenas cruzan módulos; las relaciones JPA no

**Contexto.** Las tablas se referencian entre módulos: `cuenta` guarda `clienteId` y `movimiento`
guarda `tarjetaId`.

**Decisión.** La base de datos tiene la clave ajena; en Java el campo es un `Long`, sin
`@ManyToOne` entre módulos.

**Alternativas descartadas.**

- *Solo el id, sin restricción.* La integridad depende de que ningún código se equivoque, y una
  migración o un script pueden dejar filas huérfanas.
- *Relaciones JPA entre módulos.* `ledger` navegaría a `Tarjeta` sin pasar por la API de
  `payments`: la frontera se rompe sin que nadie lo note.

**Consecuencias.** Nada se borra de verdad —la cuenta se cierra, la tarjeta se cancela, el cliente
no se da de baja y el banco propio no se borra—, así que las restricciones no arrastran borrados
en cascada. El orden de las migraciones se complica. Y una pantalla que necesita datos de dos
módulos los compone el módulo dueño con la API del otro.

## ADR-06 — La sesión es un JWT corto, sin tabla

**Contexto.** El front es una SPA y hay dos zonas con roles distintos: la banca online del cliente
y el panel del trabajador.

**Decisión.** Un JWT firmado con el rol y una caducidad de 15 a 30 minutos, emitido en el login y
validado en cada petición. Dónde vive exactamente esa emisión y esa validación queda pendiente.

**Alternativas descartadas.**

- *Sesión en base de datos.* Revocable al instante, pero obliga a dar tablas y persistencia a
  quien emite el token.
- *Sesión HTTP en memoria de Spring.* Solo encaja con un front server-side; aquí el front es una
  SPA.
- *Lista de tokens revocados en memoria.* Se pierde al reiniciar y no vale con más de una
  instancia.

**Consecuencias.** No se puede echar a alguien con la sesión abierta: se espera a que caduque. Lo
que sí es inmediato es bloquear el login (cuarto intento fallido) y sustituir una API key.

## ADR-07 — VISA es una empresa sembrada, con su CIF en configuración

**Contexto.** Las rutas `/api/visa/…` solo aceptan la clave de VISA, y VISA es una empresa cliente
más.

**Decisión.** VISA se siembra como cliente de tipo empresa, con su API key, y su CIF vive en la
configuración. El filtro de las rutas `/api/visa/**` compara el cliente de la clave con ese CIF.

**Alternativas descartadas.**

- *Un `TipoCliente` nuevo solo para VISA.* Mete en el modelo una excepción que únicamente usa la
  seguridad, y el enunciado solo contempla particular y empresa.
- *Una tabla de permisos por ruta.* Más piezas y más consultas para un único caso.
- *Dejarlo sin decidir.* Sin esto, el filtro de `/api/visa/**` no tiene con qué saber qué clave
  aceptar.

**Consecuencias.** La siembra y la comprobación leen la misma propiedad (la migración toma el CIF
de la configuración), así que se cambia en un solo sitio. Una clave que no sea la de VISA recibe
`401` aunque sea de una empresa normal.

## ADR-08 — La relación cuenta-cliente es 1 a N con FK en cuenta

**Contexto.** El front lista las cuentas de un cliente (`GET /cuentas?clienteId=:id`), pero la
tabla `cuenta` no sabía de quién era cada cuenta: no había tabla `cliente` ni `cliente_id`.

**Decisión.** Tabla `cliente` mínima (`id`, `nombre`, `tipo`) y `cliente_id` en `cuenta` con
clave ajena e índice. En JPA solo el id (`clienteId`), sin relación navegable, como el resto
de claves que cruzan módulos (ADR-05).

**Alternativas descartadas.**

- *Columna suelta sin tabla `cliente`.* Referencia sin integridad: la base no garantiza que el
  cliente exista.
- *Módulo cliente completo ahora.* El dominio lo pide a futuro (login, particular/empresa),
  pero hoy solo hace falta la FK; el módulo llegará con la sesión.
- *N a M con tabla de titulares.* El dominio dice que una cuenta pertenece a un cliente; si
  algún día hay cuentas conjuntas, se migrará a titulares.

**Consecuencias.** El listado es una consulta por `cliente_id`. No puede haber cuentas
huérfanas. El módulo `cliente` completo se construirá sobre esta tabla.
