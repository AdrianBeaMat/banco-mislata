# AGENTS.md

Instrucciones para agentes de código que trabajan en este repositorio.

## El proyecto

Banco Mislata: un banco para clientes particulares y empresas, con cuentas,
tarjetas y transferencias, y cobros a través de VISA. El back es un monolito
modular en Spring Boot y vive en `/back`; el front es una SPA en Angular y vive
en `/front`.

## Documentación: agents-wiki

Toda la documentación del proyecto vive en `agents-wiki/` y es la referencia a
consultar antes de tocar código. El punto de entrada es `agents-wiki/index.md`.

- `agents-wiki/back/` — arquitectura del back, ADR y estructura de cada capa.
- `agents-wiki/front/` — arquitectura, API y estilo del front.
- `agents-wiki/dominio/` — las palabras del negocio y sus reglas.
- `agents-wiki/comun/` — lo compartido entre back y front.

La estructura de cada capa del back la definen las skills `.claude/skills/k-back-*`:
seguirlas al crear o revisar código del back.

## Tecnologías

| Área | Tecnología |
| --- | --- |
| Lenguaje | Java 25 |
| Construcción | Maven |
| Framework | Spring Boot 4.1.1 |
| Acceso a datos | JPA para la capa DAO |
| Migraciones | Flyway |
| Base de datos | MariaDB |
| Contenedores | Docker y Docker Compose para la base de datos |
