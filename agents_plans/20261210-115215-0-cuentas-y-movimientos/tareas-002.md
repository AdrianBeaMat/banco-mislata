---
description: Proyecto front con el sistema de diseño, los componentes, diálogos y layouts de shared y el marco de la aplicación.
---

# Fase 2 · Shared de Angular

Deja `front/` creado, con el sistema de diseño de la wiki y todo lo de `shared/` que necesitan las pantallas. Todavía no hay funcionalidades.

- [✅] Crear `front/` y el sistema de diseño en `src/styles/`.
  - Angular 22 con Angular Material, SCSS, sin SSR, prefijo `mlt`, configurado como dice `/agents_wiki/front/arquitectura.md` (es-ES, EUR), sin nada de `core/auth`. Proxy de `/api` a `http://localhost:8080` en `ng serve`. `npm` sin git ni telemetría.
  - Las seis carpetas de `/agents_wiki/front/sistema-diseno/estructura-carpetas.md`, con tokens, reset, tipografía, globales con sus versiones responsivas, `l-flex`, `l-columns` y `l-extremo`, y los overrides de los componentes de Material que se usen.
  - Si Angular genera un `CLAUDE.md` o un `AGENTS.md` dentro de `front/`, se borra.
  - Hecho cuando `npx ng build` acaba sin errores ni avisos.
- [✅] Crear los componentes de `shared/` con sus tests.
  - `shared/ui/componentes/`: `boton` (`<button boton>`), `titulo`, `mensajes`, `campo-lectura`, `campo-edicion`, `tarjeta`, `tabla` con `mlt-columna`, `cargando`, `recurso` y `dialogo`.
  - `shared/ui/dialogos/`: `dialogo-mensaje` y `dialogo-confirmar`, con sus servicios.
  - `shared/ui/layout/`: `pagina` y `layout-formulario`.
  - `shared/common/`: `main-layout`, `cabecera`, `menu-lateral` y `pie`, con una opción de menú, «Cuentas».
  - Genéricos: nada de `shared/ui/` conoce cuentas ni movimientos. La tabla tiene que admitir importes y fechas con formato y filas que se pulsan también con el teclado.
  - Hecho cuando `npx ng build` y `npx ng test --watch=false` acaban en verde.
- [✅] Comprobar la fase: `npx ng build` y `npx ng test --watch=false` en verde, ninguna importación de `shared/ui/` sale de `shared/ui/`, ningún selector contra `.mdc-*` o `.mat-mdc-*`, ningún `style` en las plantillas y ningún color o tamaño escrito a mano fuera de `s01_utilities/_variables.scss`.
