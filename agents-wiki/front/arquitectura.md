---
description: Carpetas del front, qué va en cada una, cómo arranca y cómo se relacionan
---

# Arquitectura del front

SPA en Angular con Angular Material que consume la API del back. El código vive en `/front` y su
documentación, en esta carpeta.

`/front` ya tiene el scaffold de Angular 21.2 (decisión en ADR-07 de [ADR.md](ADR.md)), Angular
Material y la primera página (el detalle de cuenta). Esta página describe la estructura acordada; si
algo no encaja al programar, se cambia aquí y se deja la decisión en [ADR.md](ADR.md); no se
improvisa una carpeta nueva.

## Árbol

```text
front/
└── src/
    ├── styles/
    │   ├── s01_utilities/
    │   ├── s02_vendor/
    │   ├── s03_base/
    │   ├── s04_components/
    │   ├── s05_layouts/
    │   └── s06_global/
    └── app/
        ├── api/
        │   ├── <controller>/
        │   └── views/
        ├── core/
        │   └── auth/
        ├── shared/
        │   ├── ui/
        │   │   ├── componentes/
        │   │   ├── dialogos/
        │   │   └── layout/
        │   └── common/
        ├── features/
        │   └── <funcionalidad>/
        │       ├── paginas/
        │       ├── dialogos/
        │       ├── componentes/
        │       └── <subfuncionalidad>/
        ├── app.config.ts
        ├── app.html
        ├── app.routes.ts
        └── app.ts
```

`index.html`, `main.ts` y `styles.scss` están en `src/`, fuera de `app/`.

## Carpetas

| Carpeta | Qué va | Selector | Página |
| --- | --- | --- | --- |
| `api/` | Un servicio por controller del back, sus modelos y lo común a toda la API. No tiene interfaz. | No | [Api](api.md) |
| `core/` | Servicios sin interfaz comunes a toda la app, por tema. Hoy solo `auth/`. | No | [Core](core.md) |
| `shared/ui/componentes/` | Componentes de interfaz genéricos, que podrían llevarse a otra app. | `mlt-*` | [Shared](shared.md) |
| `shared/ui/dialogos/` | Diálogos reutilizables, con su `-service.ts`. | No | [Shared](shared.md) |
| `shared/ui/layout/` | Contenedores que colocan a otros componentes (`mlt-pagina`). | `mlt-*` | [Shared](shared.md) |
| `shared/common/` | Lo propio de esta app que no es funcionalidad: marco, cabecera, menú, pie y login. | `mlt-*` | [Shared](shared.md) |
| `features/<funcionalidad>/paginas/` | Las páginas que crea el router y el `<funcionalidad>.routes.ts`. | No | [Features](features.md) |
| `features/<funcionalidad>/dialogos/` | Diálogos de la funcionalidad, con su `-service.ts`. | No | [Features](features.md) |
| `features/<funcionalidad>/componentes/` | Componentes de negocio reutilizables. | `mlt-*` | [Features](features.md) |
| `styles/` | El SASS global, los tokens y la personalización de Material. | No | [Styles](styles.md) |

Dentro de `features/`, una **subfuncionalidad** es una parte con su propia opción de menú
(Administración › Clientes) y lleva su carpeta con las mismas tres carpetas dentro.

## Nombres

- Las **URL** van en plural y kebab-case: `/cuentas`, `/transferencias`, `/cuentas/:id`.
- Las **carpetas** de `features/` van en singular: `features/cuenta/`. Una no se deduce de la otra.
- Las carpetas y los ficheros van en kebab-case: `cuenta-bancaria-ficha/`.
- Las clases van en PascalCase: `CuentaBancariaFicha`.
- El selector de un componente normal es `mlt-` más el nombre de la carpeta:
  `mlt-cuenta-bancaria-ficha`.
- Las páginas, los diálogos, `api/` y `core/` no llevan selector.
- Las páginas no llevan `.scss`.
- **La excepción es el botón**: es un componente de atributo, `button[boton], a[boton]`, y tiene
  su propio CSS con BEM. Se explica en [Shared](shared.md).

## Dependencias

Cada carpeta solo importa de las que tiene por debajo. Si una importación va al revés, el código
está en la carpeta equivocada.

| Carpeta | Puede importar de |
| --- | --- |
| `features/` | `shared/`, `api/` y los `componentes/` y `dialogos/` de otra funcionalidad |
| `shared/common/` | `shared/ui/`, `core/` y `api/` |
| `core/` | `api/` |
| `shared/ui/` | Solo de `shared/ui/` |
| `api/` | Solo de `api/` |

- Las `paginas/` de otra funcionalidad no se importan nunca: se llega a ellas navegando.
- El error típico es un componente de `shared/ui/` que importa un modelo de `api/`: una tabla que
  recibe `CuentaBancaria[]` en vez de una lista de cualquier cosa. En cuanto conoce el banco ya no
  es genérico, y su sitio es `features/<funcionalidad>/componentes/`.

## Arranque

```text
src/
├── app/
│   ├── app.config.ts    providers de toda la app
│   ├── app.html         solo <router-outlet />
│   ├── app.routes.ts    una ruta por funcionalidad
│   └── app.ts           componente raíz, mlt-app
├── index.html           <mlt-app> y las fuentes de texto e iconos
├── main.ts              arranca App con appConfig
└── styles.scss          los @use de styles/ y el tema de Material
```

- `app.ts` y `app.html` no pintan nada: el marco (cabecera, menú y pie) va en
  `shared/common/main-layout`, para que el login salga sin él.
- `app.config.ts` conecta las piezas de toda la app:
  - las rutas de `app.routes.ts`;
  - el cliente HTTP con el interceptor de `core/auth`;
  - los avisos globales del navegador;
  - el idioma `es-ES` y la divisa `EUR`, con su locale registrado al arrancar.
- `styles.scss` carga las carpetas de `styles/` y aplica el tema de Material. Se explica en
  [Styles](styles.md).
- Todo el aspecto se decide en `styles/` y con los `*-overrides`, no con CSS sobre las clases
  internas de Material.

### Arranque local

- **Front**: `cd front && npm start`. La página de entrada es `http://localhost:4200/inicio`.
- **Back** (necesario antes de arrancar el front): levantar la base con
  `docker compose -f back/docker-compose.yml up -d` (MariaDB en el puerto host **3307**)
  y arrancar el back (Maven, `spring-boot:run`); Flyway crea y siembra el esquema y los
  repositorios leen de la base de datos.
- `front/proxy.conf.json` reenvía `/api` a `http://localhost:8080` y le quita el prefijo `/api`,
  así que el front no necesita CORS en el back.
- El front consume siempre el back real: sin el back y su base levantados, las llamadas a `/api`
  fallan. El contrato de los endpoints de hoy está en `../comun/api.md`.

## Implementado

- Scaffold de Angular 21.2 con Angular Material y Vitest (ADR-07 de [ADR.md](ADR.md)).
- `api/cuenta/` con `CuentaApi` (`getCuentas()` y `getCuenta(id)`) y `cuenta.model.ts` con los
  modelos `CuentaResumen`, `CuentaDetalle`, `Movimiento` y `TarjetaCuenta`.
- `shared/ui/componentes/` con `mlt-titulo` (icono de Material y tamaño `normal`/`xl`),
  `mlt-mensajes`, `mlt-cargando` (`mat-progress-bar`), `mlt-campo-lectura`, `mlt-columna`,
  `mlt-tabla` (`mat-card` + `mat-table`, columnas con `<mlt-columna>`, `pulsable` y
  `filaPulsada`), `mlt-tarjeta` (`mat-card`, con título, icono y opción de plegar),
  `mlt-recurso`, `mlt-dialogo` (marco de `MatDialog`) y el botón de atributo `button[boton]`.
- `shared/ui/layout/` con `mlt-pagina`, contenedor del contenido de la página.
- `features/inicio/paginas/inicio/`: resumen del cliente, sus cuentas y sus tarjetas físicas.
- `features/cuenta/paginas/cuenta-detalle/`: dinero de la cuenta, tarjetas físicas, movimientos
  con «Ver más» (máximo 30) y diálogo de detalle.
- `features/cuenta/paginas/cuenta.routes.ts`: `:id` abre `CuentaDetalle`; `''` redirige a `'1'`
  como demo mientras `cuenta-listado` siga pendiente.
- `features/cuenta/componentes/`: `mlt-cuenta-bancaria-ficha` (incluye el disponible) y
  `mlt-tarjeta-fisica`.
- `features/cuenta/dialogos/dialogo-movimiento/`, con su `dialogo-movimiento-service.ts`, que abre
  `DialogoMovimiento` con `MatDialog`.
- `shared/common/main-layout/`: `mat-sidenav-container`, `mat-sidenav` con `mat-nav-list`
  (Inicio y Cuentas), `mat-toolbar` y `<router-outlet>`, con `BreakpointObserver` para el modo
  móvil.
- 20 ficheros `.spec.ts` con 55 tests: `api.spec.ts`, `cuenta-api.spec.ts`, `app.spec.ts`,
  `inicio.spec.ts`, `cuenta-detalle.spec.ts`,
  `cuenta-bancaria-ficha.spec.ts`, `tarjeta-fisica.spec.ts`, `dialogo-movimiento.spec.ts`,
  `main-layout.spec.ts`, `titulo.spec.ts`, `pagina.spec.ts`, `cargando.spec.ts`,
  `mensajes.spec.ts`, `campo-lectura.spec.ts`, `recurso.spec.ts`, `tarjeta.spec.ts`,
  `tabla.spec.ts`, `columna.spec.ts`, `dialogo.spec.ts` y `boton.spec.ts`.

## Rutas

La carga es **eager** según ADR-02 de [ADR.md](ADR.md): `app.routes.ts`, en la raíz de `app/`,
importa arriba los componentes y los ficheros de rutas de cada funcionalidad y los asigna con
`component` y `children`, sin `loadChildren` ni `loadComponent`. `cuenta.routes.ts` importa
`CuentaDetalle` y lo asigna a `:id`; así `/cuentas/7` abre el detalle. La ruta vacía de `/cuentas`
(`''`) redirige a `'1'` como demo mientras no exista `cuenta-listado`.

```text
/
├── login               loginGuard y Login, fuera del marco
└── (marco)             authGuard y MainLayout
    ├── ''              redirige a inicio
    ├── inicio          Inicio
    ├── cuentas         cuenta.routes.ts
    │   ├── ''          redirige a '1' (demo; cuenta-listado pendiente)
    │   └── :id         CuentaDetalle
    ├── transferencias  transferencia.routes.ts
    └── administracion  solo agrupa
        ├── clientes    cliente.routes.ts
        └── comercios   comercio.routes.ts
```

- El **login** va fuera del marco: no lleva cabecera, menú ni pie.
- Las funcionalidades son **hijas de `main-layout`**, que pinta el marco y deja la página en su
  `<router-outlet>`.
- Una **ruta sin página** (`administracion`) solo agrupa sus `children`; no tiene `component`.
- La ruta vacía redirige a la página de inicio; el comodín, también. Así una URL mal escrita no deja
  la pantalla en blanco.
- Los guards se ponen en la ruta padre, no en cada página: `authGuard` en el marco y `loginGuard` en
  el login. Viven en `core/auth/`.
- El fichero de rutas de cada funcionalidad y el patrón de sus páginas están en
  [Features](features.md).

## Material en las plantillas

En las plantillas de `features/` se usan directamente `mat-icon` y `mat-card` cuando una caja no
necesita título ni plegado. Todo lo demás llega envuelto en un `mlt-*`: tabla, tarjeta, campo,
diálogo, página, título, recurso, progreso y mensajes.

La excepción son los botones. El botón (`<button boton>`) no usa `matButton`: tiene su propio CSS
con BEM y tokens, porque es la pieza con la que se construye el sistema de diseño. Se explica en
[Shared](shared.md).

## Pendiente

- Crear `cuenta-listado` y sustituir la redirección demo de `/cuentas` (`''` → `'1'`).
- Si el front es una sola SPA para `clientarea` y `backoffice` o dos aplicaciones. De momento la
  estructura vale para las dos, pero cambia el menú y los guards.
- La lista de funcionalidades y de controllers reales, que se fijará con el código.
- La URL base del API y la forma del error, que dependen de `../comun/api.md`.
