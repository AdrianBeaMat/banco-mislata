---
description: Estructura de carpetas del front en Angular, con api, core, shared y features, rutas, componentes mlt-*, lectura y escritura de datos, formularios y reglas de importación.
---

# Arquitectura del front

El front es una app de Angular 22 + Angular Material 22. La idea que lo explica todo: **los componentes los pone Angular Material** —no se programan tablas, tarjetas, campos, menús ni diálogos propios— y el aspecto de la app lo decide el **sistema de diseño**, escrito en SASS en `src/styles/`. Por eso hay carpetas que, mirando el árbol, parecería que van a estar llenas y están casi vacías.

El árbol dice dónde va cada cosa y las reglas de importación dicen quién puede usar a quién: si una importación va al revés, el código está en la carpeta equivocada. La visión de conjunto de las dos partes del sistema está en [la arquitectura común](../comun/arquitectura.md).

Los ejemplos son de una app de **mantenimiento de comunidades autónomas y municipios**: su API Java tiene `ComunidadAutonomaController` y `MunicipioController`, y su menú tiene **Comunidades autónomas** y **Municipios**. En este proyecto los nombres del dominio van en inglés, como dice [la arquitectura común](../comun/arquitectura.md#los-nombres).

Todavía no hay `core/`, login ni `api/views/`, así que `app.routes.ts` no tiene guards ni la ruta del login, y `app.config.ts` no lleva interceptor. Lo que esta página dice de ellos es cómo hay que hacerlos.

## El árbol de front/src

Los nombres entre `<>` son huecos: `<funcionalidad>` es el nombre de la funcionalidad, `<controller>` el del controller Java y `<nombre>` el del componente.

```
front/src/
├─ styles/                        todo el SASS global del sistema de diseño
├─ styles.scss                    los @use de styles/ y el tema de Material
├─ index.html                     solo <mlt-app> y las fuentes
├─ main.ts                        arranca App con appConfig
└─ app/
   ├─ app.ts                      el componente raíz, mlt-app
   ├─ app.html                    solo <router-outlet />
   ├─ app.config.ts               los providers de toda la app
   ├─ app.routes.ts               una ruta por funcionalidad con páginas
   ├─ api/                        todo lo que habla con el servidor
   │  ├─ api.ts                   API_BASE_URL, apiUrl() y mensajesError()
   │  ├─ <controller>/            un servicio por controller Java, con sus modelos
   │  └─ views/                   modelos que devuelven varios controllers
   ├─ core/
   │  └─ <tema>/                  servicio sin interfaz común a toda la app
   │     └─ auth/                 Sesion, authGuard, loginGuard y authInterceptor
   ├─ shared/
   │  ├─ ui/                      genéricos: no saben nada de esta app
   │  │  ├─ componentes/<nombre>/ componente de interfaz reutilizable, selector mlt-*
   │  │  ├─ dialogos/<nombre>/    diálogo reutilizable, con su -service.ts
   │  │  └─ layout/<nombre>/      contenedor que coloca a otros componentes
   │  └─ common/<nombre>/         propio de esta app: main-layout, cabecera, menu-lateral, pie, login
   └─ features/
      └─ <funcionalidad>/         una funcionalidad, en singular
         ├─ paginas/              las páginas del router y <funcionalidad>.routes.ts
         │  └─ <nombre>/          página: sin selector y sin .scss
         ├─ dialogos/<nombre>/    diálogo de la funcionalidad, con su -service.ts
         ├─ componentes/<nombre>/ componente de negocio reutilizable, selector mlt-* y .scss opcional
         └─ <subfuncionalidad>/   parte con su propia opción de menú; dentro, las mismas carpetas
```

## styles/: el SASS global

En `src/styles/` va todo el SASS global: las escalas y tokens, los overrides de Material, los layouts y las utilidades. Se referencia desde `styles.scss`. Qué hay dentro y cómo se organiza lo define [el tema del sistema de diseño](sistema-diseno/TEMA.md); aquí no se toca.

## La raíz: dónde arranca la app

- **`app.ts` y `app.html`**: el componente raíz (`mlt-app`) **no pinta nada**, solo tiene el `<router-outlet />`. El marco —cabecera, menú lateral y pie— no va aquí sino en `shared/common/main-layout`, para que el login salga sin él.
- **`app.config.ts`**: lo que vale para toda la app. Aquí se conectan las piezas de las otras carpetas: las rutas de `app.routes.ts`, el interceptor de `core/auth` y la función de `api/` que lee los errores ([`MENSAJES_ERROR`](#mlt-recurso-los-datos-y-los-errores)), y se fija el idioma (`es-ES`) y la moneda (`EUR`) para que los pipes y los componentes de Material formateen igual en toda la app:

  ```typescript
  import { registerLocaleData } from '@angular/common';
  import { provideHttpClient, withInterceptors } from '@angular/common/http';
  import localeEs from '@angular/common/locales/es';
  import {
    ApplicationConfig,
    DEFAULT_CURRENCY_CODE,
    LOCALE_ID,
    provideBrowserGlobalErrorListeners,
  } from '@angular/core';
  import { provideRouter, withComponentInputBinding } from '@angular/router';

  import { mensajesError } from './api/api';
  import { routes } from './app.routes';
  import { authInterceptor } from './core/auth/auth-interceptor';
  import { MENSAJES_ERROR } from './shared/ui/componentes/recurso/mensajes-error';

  registerLocaleData(localeEs);

  export const appConfig: ApplicationConfig = {
    providers: [
      provideBrowserGlobalErrorListeners(),
      provideRouter(routes, withComponentInputBinding()),
      provideHttpClient(withInterceptors([authInterceptor])),
      { provide: LOCALE_ID, useValue: 'es-ES' },
      { provide: DEFAULT_CURRENCY_CODE, useValue: 'EUR' },
      { provide: MENSAJES_ERROR, useValue: mensajesError },
    ],
  };
  ```

- **`index.html`**: solo `<mlt-app>` y las fuentes del texto y de los iconos. No hay nada más de la app fuera de Angular.

## api/: todo lo que habla con el servidor

Refleja el API Java: **una carpeta por controller**, en kebab-case y sin el sufijo `Controller` (`ComunidadAutonomaController` → `api/comunidad-autonoma/`).

```
api/
├─ api.ts                        Datos comunes a toda la API
├─ comunidad-autonoma/           ComunidadAutonomaController
│  ├─ comunidad-autonoma-api.ts
│  ├─ comunidad-autonoma-api.spec.ts
│  └─ comunidad-autonoma.model.ts
├─ municipio/                    MunicipioController
│  ├─ municipio-api.ts
│  ├─ municipio-api.spec.ts
│  └─ municipio.model.ts
└─ views/
   └─ estadisticas.model.ts      Modelos comunes a varios endpoints
```

- **`api.ts`**: la URL base `API_BASE_URL`, la función `apiUrl()`, que monta todas las URL de la API, y `mensajesError()`, que saca los mensajes de una respuesta de error. Los servicios de `api/` no escriben URLs a mano.
- **Cada carpeta de controller** tiene el servicio `<controller>-api.ts`, su test `<controller>-api.spec.ts` y los `.model.ts` de lo que devuelve. Lo que se le envía (`CreateMunicipio`) va en el mismo `.model.ts` que lo que devuelve (`Municipio`). **Las lecturas devuelven un `httpResource`**, que es lo que recibe `mlt-recurso` en la página, y **las escrituras, una `Promise`**, con `HttpClient` y `firstValueFrom` ([ADR-03](ADR.md)):

  ```typescript
  // MunicipioController
  @Injectable({ providedIn: 'root' })
  export class MunicipioApi {
    private readonly http = inject(HttpClient);

    getMunicipios() {
      return httpResource<Municipio[]>(() => apiUrl('Municipio'));
    }

    getMunicipio(id: Signal<string | undefined>) {
      return httpResource<Municipio>(() => {
        const municipioId = id();
        return municipioId ? apiUrl('Municipio', municipioId) : undefined;
      });
    }

    createMunicipio(datos: CreateMunicipio): Promise<Municipio> {
      return firstValueFrom(this.http.post<Municipio>(apiUrl('Municipio'), datos));
    }
  }
  ```

  - Los parámetros de consulta no se escriben en la URL. En lugar de ella, la función devuelve un objeto que los lleva en `params`: `{ url: apiUrl('Movement'), params: { accountId: accountId() } }`.
  - Si la función del `httpResource` devuelve `undefined`, no se pide nada. Así el mismo formulario sirve para crear, sin `id`, y para editar.

- **`views/`**: los modelos que devuelven varios controllers, para que **ninguna carpeta de controller dependa de otra**.

## core/: servicios sin interfaz

Servicios **sin interfaz** comunes a toda la app, cada uno en la carpeta de su tema. El tema que siempre hay es la sesión, `core/auth/`:

- `Sesion` guarda quién ha entrado.
- Los guards controlan el acceso a las rutas: `authGuard` manda al login si no hay sesión y `loginGuard` saca del login si ya la hay.
- `authInterceptor` acompaña cada petición HTTP; cuando el servidor dice que la sesión ha caducado, manda a la persona usuaria al login.

## shared/: lo que no es una funcionalidad

- **`shared/ui/`** es lo **genérico**: no conoce esta app y podría llevarse a otra tal cual.
  - `componentes/`: componentes de interfaz, **uno por carpeta**, con selector `mlt-*` (`mlt-tabla`, `mlt-titulo`...).
  - `dialogos/`: diálogos reutilizables, uno por carpeta con su componente y su `-service.ts`.
  - `layout/`: contenedores que colocan a otros componentes (`mlt-pagina`, `mlt-layout-formulario`).
- **`shared/common/`** es lo **propio de esta app que no es una funcionalidad**: el marco y el login.
  - `main-layout/`: el marco —cabecera, menú lateral, contenido y pie— donde van las páginas.
  - `cabecera/`, `menu-lateral/` y `pie/`: las piezas del marco.
  - `login/`: la pantalla de entrada, fuera del marco.

Los diálogos —el marco `mlt-dialogo`, los servicios con `ConfiguracionDialogo` y dónde va cada uno— se detallan en [cómo se trabajan los diálogos](dialogos.md).

## features/: una carpeta por funcionalidad

Lo normal es que cada funcionalidad sea una opción del menú. La que no lo es no tiene `paginas/` ni rutas, y se ve desde las páginas de otra: los movimientos se ven en el detalle de su cuenta, así que `features/movement/` solo tiene `componentes/` y `dialogos/`, que usa `features/account/`.

La carpeta va **en singular** (`producto`, no `productos`), aunque la URL vaya en plural. Dentro van hasta tres carpetas, cada una con una subcarpeta por componente y solo si tiene algo:

| Carpeta | Qué va | Selector | `.scss` |
| --- | --- | --- | --- |
| `paginas/` | Las que crea el router, y junto a ellas el fichero de rutas `<funcionalidad>.routes.ts` | No | No |
| `dialogos/` | Los que se abren con su servicio, cada uno con su `-service.ts` | No | No |
| `componentes/` | Componentes de negocio reutilizables (fichas, tablas propias de la app) | `mlt-*` | Opcional |

```
features/
├─ comunidad-autonoma/
│  ├─ paginas/
│  │  ├─ comunidad-autonoma.routes.ts
│  │  ├─ comunidad-autonoma-listado/
│  │  │  ├─ comunidad-autonoma-listado.ts
│  │  │  ├─ comunidad-autonoma-listado.html
│  │  │  └─ comunidad-autonoma-listado.spec.ts
│  │  └─ comunidad-autonoma-formulario/
│  └─ componentes/
│     └─ comunidad-autonoma-ficha/          mlt-comunidad-autonoma-ficha
└─ municipio/
   ├─ paginas/
   │  ├─ municipio.routes.ts
   │  ├─ municipio-listado/
   │  └─ municipio-formulario/
   ├─ dialogos/
   │  └─ dialogo-municipio-ficha/           con su dialogo-municipio-ficha-service.ts
   └─ componentes/
      ├─ municipio-ficha/                   mlt-municipio-ficha
      └─ municipio-tabla/                   mlt-municipio-tabla, también la usa comunidad-autonoma
```

- **Las `paginas/`** son lo que más hay y lo más sencillo: un `.ts` que pide los datos a `api/` y un `.html` que coloca componentes de `shared/`. **Ninguna página tiene `.scss`.**
- **Los `componentes/`** son la parte de la pantalla que es solo de esta app y Material no tiene nada parecido: por eso son los únicos de `features/` que pueden tener `.scss` propio. El que solo usa componentes de `shared/` sin añadirles aspecto, como `mlt-movement-tabla`, no lo lleva.
- **Un pipe o una función de una funcionalidad** van también en sus `componentes/`, en una carpeta con su nombre: `features/account/componentes/iban/iban-pipe.ts` tiene la función `formatearIban()`, para el TypeScript, y el pipe `iban`, que la usa en las plantillas.
- **Subfuncionalidades**: una funcionalidad con varias partes que tienen su propia opción en el menú lleva **una carpeta por parte**, cada una con sus propias `paginas/`, `dialogos/` y `componentes/`.
- Una funcionalidad puede usar los `componentes/` y los `dialogos/` de otra (la ficha de una comunidad autónoma usa `mlt-municipio-tabla` y abre `DialogoMunicipioFicha`). Las `paginas/` de otra **no se importan nunca**: se llega a ellas navegando con el router.

## Las rutas: un fichero por funcionalidad

Las rutas de las páginas de una funcionalidad van en su `paginas/<funcionalidad>.routes.ts`, relativas a la ruta de la funcionalidad. Cada página se carga con `loadComponent` cuando se entra en ella:

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./municipio-listado/municipio-listado').then((m) => m.MunicipioListado),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./municipio-formulario/municipio-formulario').then((m) => m.MunicipioFormulario),
  },
];
```

**El `:id` llega a la página como una entrada** con el mismo nombre, gracias al `withComponentInputBinding()` de `app.config.ts`, y se le pasa tal cual a `api/`. Es siempre un texto:

```typescript
readonly id = input.required<string>();
protected readonly recurso = inject(MunicipioApi).getMunicipio(this.id);
```

Si la página también se abre desde una ruta sin `:id`, como la de crear, la entrada es opcional: `input<string>()`. Esa ruta (`nueva`) va antes que `:id`, que si no se quedaría con ella.

`app.routes.ts`, en la raíz de `app/`, **no conoce las páginas**: tiene una ruta por funcionalidad con páginas, que carga su fichero con `loadChildren`. Así `/municipios` abre el listado y `/municipios/7` el formulario del municipio 7. Todas son hijas de `main-layout`, que pinta el marco y pone la página en su `<router-outlet>`; el login va fuera, porque no lleva marco:

```typescript
import { Routes } from '@angular/router';

import { authGuard, loginGuard } from './core/auth/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [loginGuard],
    loadComponent: () => import('./shared/common/login/login').then((m) => m.Login),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./shared/common/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'municipios' },
      {
        path: 'comunidades-autonomas',
        loadChildren: () =>
          import('./features/comunidad-autonoma/paginas/comunidad-autonoma.routes').then(
            (m) => m.routes,
          ),
      },
      {
        path: 'municipios',
        loadChildren: () =>
          import('./features/municipio/paginas/municipio.routes').then((m) => m.routes),
      },
    ],
  },
  { path: '**', redirectTo: 'municipios' },
];
```

- **Las URL van en plural y en kebab-case** (`/municipios`, `/comunidades-autonomas/:id`), aunque las carpetas vayan en singular.
- **Las subfuncionalidades cuelgan de una ruta sin página** (`administracion`) que solo agrupa sus `children`: dentro, cada opción de menú lleva su propio `loadChildren` a las rutas de su carpeta.

## Los componentes los pone Angular Material

No hay un componente propio por cada componente de Material. Se crea un `mlt-*` solo en dos casos:

- **Material no lo tiene**: el título de una página, los mensajes de error, un campo de solo lectura → `mlt-titulo`, `mlt-mensajes`, `mlt-campo-lectura`.
- **El mismo código de Material se repite en muchas páginas**: una tabla de Material es un `matColumnDef`, un `matHeaderCellDef` y un `matCellDef` por columna, más las filas; con `mlt-tabla` es una línea por columna → `mlt-tabla`, `mlt-tarjeta`, `mlt-campo-edicion`, `mlt-cargando`, `mlt-recurso`, `mlt-dialogo`.

| Componente | Por dentro | Qué aporta |
| --- | --- | --- |
| `mlt-tabla` | `mat-card` y `mat-table` | Las columnas con `<mlt-columna>`, el formato de importes y fechas, y las filas que se pulsan con el ratón o el teclado |
| `mlt-tarjeta` | `mat-card` | El título con icono y que se pueda plegar |
| `mlt-campo-edicion` | `mat-form-field` y `matInput` | La etiqueta, la ayuda y los errores de un campo de [formulario](#los-formularios) |
| `mlt-cargando` | `mat-progress-bar` | La barra mientras carga, los errores si falla y el contenido al terminar |
| `mlt-recurso` | `mlt-cargando` | Recibe un `httpResource` de `api/` y pasa sus datos a la tabla o la ficha de dentro |
| `mlt-dialogo` | `mat-dialog-close` | El marco de todos los diálogos: título y botón de cerrar |
| `mlt-titulo`, `mlt-mensajes`, `mlt-campo-lectura` | HTML propio | Material no tiene nada parecido |

**Nunca se envuelve sin aportar**: un `mlt-icono` que por dentro es un `mat-icon` solo esconde la API de Material. Por eso `mat-icon` se usa directamente en todas las plantillas. La excepción que sí se programa es el **botón** (`<button boton>`): no usa `matButton`, tiene su propio CSS con BEM y tokens, porque es el bloque con el que se construye el sistema de diseño; cómo se hace, en [el sistema de diseño](sistema-diseno/TEMA.md). También vale en un enlace: `<a boton routerLink="…">`.

Las plantillas de `shared/` usan los `mat-*` que necesiten: el marco, por ejemplo, está hecho con `mat-toolbar`, `mat-sidenav` y `mat-nav-list`. En las de `features/` solo aparecen dos etiquetas de Material, **`mat-icon` y `mat-progress-bar`**, y todo lo demás llega ya envuelto en un `mlt-*` ([ADR-01](ADR.md)). Esta es la página entera del listado de municipios:

```html
<mlt-pagina>
  <mlt-titulo tamanyo-xl titulo="Municipios" icono="location_city" descripcion="Los municipios de cada comunidad autónoma." />

  <mlt-recurso [recurso]="recursoListado">
    <mlt-tabla pulsable (filaPulsada)="abrir($event)">
      <mlt-columna campo="nombre" titulo="Nombre" destacada />
      <mlt-columna campo="comunidadAutonoma" titulo="Comunidad autónoma" secundaria />
    </mlt-tabla>
  </mlt-recurso>
</mlt-pagina>
```

En una columna de importes que suman y restan se pone `con-signo`: los distingue con `+` y `-` además del color, para que no dependa solo de él.

### mlt-recurso: los datos y los errores

`mlt-recurso` recibe un `httpResource` y enseña la barra mientras carga, los errores con un botón para reintentar si falla, y lo que lleva dentro cuando termina.

- **Los datos llegan por inyección a lo que va dentro.** Por eso la tabla del ejemplo no lleva `[filas]`: inyecta el `Recurso` que la contiene y lee sus `datos()`. Un componente propio que vaya dentro puede hacer lo mismo con `inject(Recurso)`. Fuera de un `mlt-recurso`, las filas se le pasan a la tabla con `[filas]`.
- **Si la plantilla lee `value()`, antes comprueba `hasValue()`.** Lo que va dentro de `<mlt-recurso>` se evalúa aunque no se vea, y `value()` lanza un error si la petición ha fallado:

  ```html
  <mlt-recurso [recurso]="recurso">
    @if (recurso.hasValue()) {
      <mlt-campo-lectura etiqueta="Nombre" [valor]="recurso.value().nombre" />
    }
  </mlt-recurso>
  ```

- **Los mensajes de error los saca la función del token `MENSAJES_ERROR`**, porque `shared/ui/` no puede importar de `api/` ([ADR-02](ADR.md)). Se conecta en `app.config.ts`, como se ve [arriba](#la-raíz-dónde-arranca-la-app).

### Los errores de una escritura

Una escritura no pasa por `mlt-recurso`: la página la espera con `await` y, si falla, saca los mensajes con `mensajesError()` de `api/api.ts`. Dónde los enseña depende de dónde sale la acción:

- **En un formulario**, en un `<mlt-mensajes>` de la página. Se deja siempre en la plantilla, sin `@if`: vacío no pinta nada, y los lectores de pantalla solo avisan de lo que aparece en una alerta que ya existía.
- **En un elemento de una lista**, con `DialogoMensajeService`, porque el elemento puede estar lejos del principio de la página. Es lo que hace el listado de cuentas al cerrar una.

Si la página sigue abierta después de escribir, recarga sus datos con el `reload()` del recurso.

### Los formularios

Se hacen con **Signal Forms** (`@angular/forms/signals`): las reglas y sus mensajes van en el `form()` de la página, y cada campo se le pasa a un `mlt-campo-edicion`, que enseña sus errores al salir de él o al enviar.

```typescript
readonly modelo = signal({ nombre: '', habitantes: null as number | null });
readonly formulario = form(
  this.modelo,
  (ruta) => {
    required(ruta.nombre, { message: 'El nombre es obligatorio.' });
    min(ruta.habitantes, 0, { message: 'Los habitantes no pueden ser negativos.' });
  },
  { submission: { action: () => this.guardar() } },
);
readonly errores = signal<string[]>([]);

private async guardar(): Promise<void> {
  this.errores.set([]);
  try {
    await this.municipioApi.createMunicipio(this.modelo());
  } catch (error) {
    this.errores.set(mensajesError(error));
    return;
  }
  await this.router.navigate(['/municipios']);
}
```

```html
<form [formRoot]="formulario">
  <mlt-layout-formulario>
    <mlt-campo-edicion [formField]="formulario.nombre" etiqueta="Nombre" />
    <mlt-campo-edicion [formField]="formulario.habitantes" etiqueta="Habitantes" tipo="number" />
    <button boton acciones type="submit" [disabled]="formulario().submitting()">Guardar</button>
  </mlt-layout-formulario>
</form>
<mlt-mensajes [mensajes]="errores()" />
```

`mlt-layout-formulario` va dentro del `<form>` y coloca los campos y, debajo, los botones que llevan el atributo `acciones`. Un campo numérico vacío vale `null`, no 0.

- **`[formRoot]` envía el formulario**: llama a la `action` de `submission` solo si no hay errores; si los hay, los enseña.
- **No se envía dos veces**: hasta que acaba la promesa de la `action`, `submitting()` es `true` y otro envío no hace nada. Por eso `guardar()` espera a la escritura con `await`.
- **Las reglas que no están en el `form()` las comprueba el servidor**, como las del número de cuenta. Sus mensajes no dicen de qué campo son y se enseñan juntos, como [los de cualquier escritura](#los-errores-de-una-escritura).

## Quién usa a quién

Cada carpeta solo importa de las que tiene por debajo. Si una importación va al revés, el código está en la carpeta equivocada.

| Carpeta | Puede importar de |
| --- | --- |
| `features/` | `shared/`, `api/` y los `componentes/` y `dialogos/` de otra funcionalidad |
| `shared/common/` | `shared/ui/`, `core/` y `api/` |
| `core/` | `api/` |
| `shared/ui/` | Solo de `shared/ui/` |
| `api/` | Solo de `api/` |

Nunca de las `paginas/` de otra funcionalidad: a ellas se llega navegando con el router.

El error típico es un componente de `shared/ui/` que importa un modelo de `api/`: una tabla que recibe `Municipio[]` en vez de una lista de cualquier cosa. En cuanto conoce la app ya no es genérico, y su sitio es `features/<funcionalidad>/componentes/`.

---

Fuentes:

- [DIW · Angular: Estructura de carpetas](https://logongas.es/doku.php?id=clase:daw:diw:angular-estructura-carpetas)
