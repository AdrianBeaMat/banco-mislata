# Wiki de Banco Mislata

Banco Mislata es un banco online para particulares y empresas, con panel para los trabajadores y conexión con VISA, con otros bancos y con las aplicaciones de las empresas clientes. Es un proyecto de clase (DAW). De todo eso, hoy se pueden gestionar las cuentas bancarias y consultar sus movimientos, sin login y con los datos en memoria.

El proyecto tiene dos partes:

- **`back/`**: la API REST, en Java + Spring Boot, organizada como monolito modular.
- **`front/`**: la aplicación web, en Angular con Angular Material y SASS. Tiene su propio sistema de diseño.

Esta wiki recoge qué hace la aplicación (dominio), cómo está organizada cada parte, cómo se comunican, cómo se compila y arranca, y por qué es así (ADR). Es la referencia tanto para quien programa como para los agentes que trabajen en el proyecto.

## Dominio

- [Cuenta](dominio/cuenta.md) — Qué es una cuenta bancaria, las reglas de su número y de su saldo, qué se puede hacer con ella y qué supone cerrarla.
- [Movimiento](dominio/movimiento.md) — Qué es un movimiento de una cuenta, qué datos tiene, cuándo aparece y en qué orden se consulta.
- [Glosario del dominio](dominio/glosario.md) — Las palabras de las cuentas y los movimientos y qué significan.

## Común

- [Arquitectura](comun/arquitectura.md) — Visión general de la arquitectura, las dos partes del sistema, el idioma de los nombres, cómo se comunican y el formato de los datos y los errores.
- [ADR común](comun/ADR.md) — Decisiones que afectan al back y al front y por qué, como el idioma de los nombres del código.
- [Compilar y arrancar](comun/compilar-y-arrancar.md) — Cómo compilar, probar y arrancar el back y el front, qué hace falta tener instalado, cómo se conectan en local y con qué datos empieza.

## Back

- [Arquitectura del back](back/arquitectura.md) — Monolito modular, módulos de negocio con API pública e internal, capas, dos flujos de entrada, validación y errores, persistencia en memoria y verificación con Spring Modulith y ArchUnit.
- [ADR del back](back/ADR.md) — Decisiones de la arquitectura del back y por qué.
- [Glosario del back](back/glosario.md) — Las palabras propias del back y qué significan.

## Front

- [Arquitectura del front](front/arquitectura.md) — Estructura de carpetas del front en Angular, con api, core, shared y features, rutas, componentes mlt-*, lectura y escritura de datos, formularios y reglas de importación.
- [ADR del front](front/ADR.md) — Decisiones de la arquitectura del front y por qué.
- [Los diálogos](front/dialogos.md) — Cómo se crean y se abren los diálogos, con el marco mlt-dialogo, los servicios con ConfiguracionDialogo y dónde va cada fichero.
- [Glosario del front](front/glosario.md) — Las palabras propias del front y qué significan.
- [El sistema de diseño](front/sistema-diseno/TEMA.md) — El sistema de diseño propio, con las carpetas de SASS, BEM, tokens, globales, layouts y la personalización de Angular Material.
