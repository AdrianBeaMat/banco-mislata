# Banco Mislata

Banco para clientes particulares y empresas: cuentas, tarjetas y transferencias, con cobros a
través de VISA y transferencias con otros bancos. El código vive en `/back` (monolito modular en
Spring Boot) y `/front` (Angular), sobre una base de datos relacional; su documentación vive en
`/agents-wiki`.

Esta wiki cuenta cómo es el proyecto y por qué, tomando el código como fuente. Aquí no van
especificaciones, diseños ni tareas. Las reglas de la propia wiki están en [wiki.md](wiki.md).

## Back

- [Arquitectura](back/arquitectura.md): Módulos del back, sus fronteras y reglas de dependencia.
- [ADR](back/ADR.md): Decisiones del back y las alternativas que se descartaron.
- [Application](back/application.md): Estructura de carpetas de la capa application de un módulo del back.
- [Controller](back/controller.md): Estructura de carpetas de la capa controller de un módulo del back.
- [Domain](back/domain.md): Estructura de carpetas de la capa domain de un módulo del back.
- [Persistence](back/persistence.md): Estructura de carpetas de la capa persistence de un módulo del back, el esquema que la sostiene y su estado actual.

## Front

- [Arquitectura](front/arquitectura.md) — Carpetas del front, qué va en cada una, cómo arranca y cómo se relacionan
- [Api](front/api.md) — Servicios que hablan con el back, modelos y views
- [Core](front/core.md) — Sesión, guards e interceptor de toda la app
- [Shared](front/shared.md) — Componentes, diálogos, layouts y el marco de la app
- [Features](front/features.md) — Páginas, rutas, componentes y diálogos de cada funcionalidad
- [Styles](front/styles.md) — SASS global, tokens y personalización de Angular Material
- [Glosario](front/glosario.md) — Las palabras propias del front y qué significan
- [ADR](front/ADR.md) — Decisiones del front y las alternativas que se descartaron

## Comun

- [Arquitectura](comun/arquitectura.md) — Visión general del back modular, el front Angular y cómo se comunican
- [Api](comun/api.md) — El contrato REST entre el front y el back: URLs, estados HTTP, formato de los errores y CORS

## Dominio

- [Glosario](dominio/glosario.md) — Las palabras del negocio bancario y qué significan
- [Usuarios](dominio/usuarios.md) — Los tipos de usuario del banco y qué puede hacer cada uno
- [Cliente](dominio/cliente.md) — Qué es un cliente, sus dos tipos y cómo accede al banco
- [Trabajador](dominio/trabajador.md) — Qué es un trabajador y qué puede gestionar en el panel
- [Banco](dominio/banco.md) — Los bancos de la clase, el propio y para qué sirve el código
- [Cuenta bancaria](dominio/cuenta-bancaria.md) — Qué es una cuenta, su saldo, su disponible y cuándo se cierra
- [Movimiento](dominio/movimiento.md) — Qué es un movimiento y qué guarda según de dónde venga
- [Retención](dominio/retencion.md) — La retención de VISA: qué aparta y cuándo se convierte en cargo
- [Transferencia](dominio/transferencia.md) — Qué es una transferencia y por qué no tiene estados
- [Tarjeta](dominio/tarjeta.md) — Qué es una tarjeta, sus estados y cómo cambia su límite diario
- [Comercio](dominio/comercio.md) — Qué es un comercio, su FUC y cómo cobra con tarjeta
- [Terminal](dominio/terminal.md) — Qué es una terminal y cómo se numera en un comercio
- [Cobro con tarjeta](dominio/cobro-con-tarjeta.md) — El cobro con tarjeta de principio a fin: retención, cargo y abono
- [Transferencias entre bancos](dominio/transferencias-entre-bancos.md) — Cómo viaja el dinero entre bancos y cómo vuelve una devolución
- [Acceso y bloqueo](dominio/acceso-y-bloqueo.md) — Cómo se registra y entra cada usuario y cómo se bloquea y desbloquea
