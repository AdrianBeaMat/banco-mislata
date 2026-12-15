---
description: Carpetas del front, qué va en cada una, cómo arranca y cómo se relacionan
---

# Arquitectura del front

SPA en Angular con Angular Material que consume la API del back. El código vive en `/front` y su
documentación, en esta carpeta.

`/front` ya tiene el scaffold de Angular 22, Angular Material y la primera página (el detalle de
cuenta). Esta página describe la estructura acordada; si algo no encaja al programar, se cambia aquí
y se deja la decisión en [ADR.md](ADR.md); no se improvisa una carpeta nueva.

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
- **Back** (opcional mientras haya mocks):
  `java -jar back/target/banco-0.0.1-SNAPSHOT.jar --spring.profiles.active=local`.
  El perfil `local` desactiva JPA y Flyway mientras los repositorios son en memoria.
- `front/proxy.conf.json` reenvía `/api` a `http://localhost:8080`, así que el front no necesita
  CORS en el back.
- El listado de cuentas y los movimientos se sirven hoy con el interceptor de mock de
  `api/mock/` (`USAR_MOCKS` en `app.config.ts`); se cuenta en [Api](api.md).

## Implementado

- Scaffold de Angular 22 con Angular Material y Vitest.
- `api/cuenta/` con `CuentaApi`, los modelos `CuentaResumen`, `CuentaDetalle`, `Movimiento` y
  `TarjetaCuenta`, y `api/mock/` con el interceptor de demostración.
- `features/inicio/paginas/inicio/`: resumen del cliente, sus cuentas y sus tarjetas físicas.
- `features/cuenta/paginas/cuenta-detalle/`: dinero de la cuenta, tarjetas físicas, movimientos
  con «Ver más» (máximo 30) y diálogo de detalle.
- `features/cuenta/componentes/`: `mlt-cuenta-bancaria-ficha` y `mlt-tarjeta-fisica`.
- `features/cuenta/dialogos/dialogo-movimiento/`, con su `-service.ts`.
- `shared/ui/` con `mlt-pagina`, `mlt-titulo`, `mlt-mensajes`, `mlt-cargando`,
  `mlt-campo-lectura`, `mlt-tabla` (importes con signo y filas clicables) y el botón de atributo
  `button[boton]`.
- `shared/common/main-layout/` con la cabecera, el menú lateral (Inicio y Cuentas) y el
  `router-outlet`.

## Rutas

`app.routes.ts`, en la raíz de `app/`, no conoce las páginas: tiene una ruta por funcionalidad que
carga su fichero con `loadChildren`. Así `/cuentas` abre el listado y `/cuentas/7` el detalle.

```text
/
├── login               loginGuard y Login, fuera del marco
└── (marco)             authGuard y MainLayout
    ├── ''              redirige a cuentas
    ├── cuentas         cuenta.routes.ts
    ├── transferencias  transferencia.routes.ts
    └── administracion  solo agrupa
        ├── clientes    cliente.routes.ts
        └── comercios   comercio.routes.ts
```

- El **login** va fuera del marco: no lleva cabecera, menú ni pie.
- Las funcionalidades son **hijas de `main-layout`**, que pinta el marco y deja la página en su
  `<router-outlet>`.
- Una **ruta sin página** (`administracion`) solo agrupa sus `children`; no tiene `loadComponent`.
- La ruta vacía redirige a la página de inicio; el comodín, también. Así una URL mal escrita no deja
  la pantalla en blanco.
- Los guards se ponen en la ruta padre, no en cada página: `authGuard` en el marco y `loginGuard` en
  el login. Viven en `core/auth/`.
- El fichero de rutas de cada funcionalidad y el patrón de sus páginas están en
  [Features](features.md).

## Material en las plantillas

En las plantillas de `features/` solo aparecen dos etiquetas de Material: `mat-icon` y
`mat-progress-bar`. Todo lo demás llega envuelto en un `mlt-*`: tabla, tarjeta, campo, diálogo,
página, título y mensajes.

La excepción son los botones. El botón (`<button boton>`) no usa `matButton`: tiene su propio CSS
con BEM y tokens, porque es la pieza con la que se construye el sistema de diseño. Se explica en
[Shared](shared.md).

## Pendiente

- Si el front es una sola SPA para `clientarea` y `backoffice` o dos aplicaciones. De momento la
  estructura vale para las dos, pero cambia el menú y los guards.
- La lista de funcionalidades y de controllers reales, que se fijará con el código.
- La carpeta `styles/`, que se cuenta en [Styles](styles.md) y en el tema de sistema de diseño.
- La URL base del API y la forma del error, que dependen de `../comun/api.md`.
