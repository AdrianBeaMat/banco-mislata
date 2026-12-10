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
- [Persistence](back/persistence.md): Estructura de carpetas de la capa persistence de un módulo del back.
