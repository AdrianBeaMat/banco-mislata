---
description: Componentes, diálogos, layouts y el marco de la app
---

# Shared

`shared/` guarda los componentes con interfaz que **no son una funcionalidad**. Se divide en dos:

- `ui/`: lo genérico, que no conoce esta app y podría llevarse a otra.
- `common/`: lo propio de esta app que no es una funcionalidad: el marco y el login.

Esta página fija el contrato y los patrones; el código real va en `/front`.

## Árbol

```text
shared/
├── ui/
│   ├── componentes/
│   │   └── <nombre>/
│   ├── dialogos/
│   │   └── <dialogo>/
│   └── layout/
│       └── <nombre>/
└── common/
    ├── main-layout/
    ├── cabecera/
    ├── menu-lateral/
    ├── pie/
    └── login/
```

## shared/ui/componentes

Aquí van los componentes de interfaz genéricos: `mlt-tabla`, `mlt-columna`, `mlt-tarjeta`,
`mlt-campo-edicion`, `mlt-cargando`, `mlt-recurso`, `mlt-titulo`, `mlt-texto`, `mlt-mensajes`,
`mlt-campo-lectura` y el marco `mlt-dialogo`.

**No hay un componente propio por cada componente de Material.** Se crea uno solo en dos casos:

- **Material no lo tiene**: el título de una página, los mensajes de error, un campo de solo
  lectura.
- **El mismo código de Material se repite en muchas páginas**: una tabla de Material es un
  `matColumnDef`, un `matHeaderCellDef` y un `matCellDef` por columna, más las filas; con
  `mlt-tabla` es una línea por columna.

Un componente que solo envuelve a uno de Material sin aportar nada sobra: un `mlt-icono` que por
dentro es un `mat-icon` solo esconde la API de Material. Por eso `mat-icon` se usa directamente en
todas las plantillas.

| Componente | Por dentro | Qué aporta |
| --- | --- | --- |
| `mlt-tabla` | `mat-card` y `mat-table` | Las columnas con `<mlt-columna>`, `pulsable` y `filaPulsada` |
| `mlt-columna` | No pinta nada | Declara una columna de `mlt-tabla`: `campo`, `titulo`, `tipo`, `destacada`, `secundaria` y `numerico` |
| `mlt-tarjeta` | `mat-card` | El título con icono y que se pueda plegar |
| `mlt-campo-edicion` | `mat-form-field` y `matInput` | Etiqueta, campo y el botón de ver la contraseña |
| `mlt-cargando` | `mat-progress-bar` | La barra mientras carga, los errores si falla y el contenido al terminar |
| `mlt-recurso` | `mlt-cargando` | Recibe un `httpResource` de `api/` y pasa sus datos a la tabla o la ficha de dentro |
| `mlt-dialogo` | `mat-dialog-close` | El marco de todos los diálogos: título y botón de cerrar |
| `mlt-titulo`, `mlt-texto`, `mlt-mensajes`, `mlt-campo-lectura` | HTML propio | Material no tiene nada parecido |

**Tabla y columnas.** `mlt-tabla` recibe `[datos]`, `[pulsable]` y emite `(filaPulsada)`; por dentro
construye un `mat-table` con una columna por cada `<mlt-columna>` proyectada. `mlt-columna` no
pinta nada por sí misma: declara `campo` y `titulo` (obligatorios), `tipo` (`texto`, `moneda` o
`importe`) y los flags visuales `destacada`, `secundaria` y `numerico`. Cuando `pulsable` es
verdadero, la fila se activa con clic o teclado (Enter o Espacio) y emite la fila pulsada.

**Recurso.** `mlt-recurso` recibe `[recurso]` (el `HttpResourceRef`) y `[error]` (los mensajes ya
convertidos con `mensajesError()` por la página, porque `shared/ui` no importa de `api/`). Muestra
`mlt-cargando` mientras carga o los errores y entrega los datos al `<ng-template let-datos>`
proyectado.

### Cómo se crea un componente

Un componente suele ser cuatro ficheros en una carpeta con su nombre:

```text
<componente>/
├── <componente>.ts
├── <componente>.html
├── <componente>.scss
└── <componente>.spec.ts
```

La carpeta y los ficheros van en kebab-case y en singular; la clase, en PascalCase. El selector es
`mlt-` más el nombre de la carpeta.

En el decorador del componente:

- `selector` es la etiqueta que se usa en la plantilla.
- `templateUrl` y `styleUrl` apuntan al HTML y al SCSS del componente. Si la plantilla es una sola
  línea, se puede usar `template` en vez de `templateUrl`.
- `imports` lleva solo lo que usa la plantilla: componentes y pipes.
- `changeDetection` es siempre `OnPush` en todo el proyecto.

**Usar el componente** es importarlo en el `imports` del que lo usa y escribir su etiqueta. Si no
se importa, Angular avisa de que la etiqueta no existe. Es distinto con los componentes de atributo,
que se explican más abajo.

**Contenido de la etiqueta.** Un componente puede dejar un hueco para lo que le pasen por dentro
con `<ng-content>`: es lo que hace `mlt-panel`, cuyo `<section class="c-panel">` envuelve lo que
escriba quien lo usa.

**Entradas con `input()`.** Cada atributo que recibe el componente es una propiedad creada con
`input()`. Se lee llamándola como una función: `precio()`. Es una señal de solo lectura: la cambia
quien usa el componente, no el propio componente.

| Forma | Para qué |
| --- | --- |
| `input.required<T>()` | Una entrada obligatoria, sin valor por defecto. |
| `input(valor)` | Una entrada con valor por defecto; el tipo se deduce de él. |
| `input<Tipo>(valor)` | Una entrada con valores limitados, como `funcion`. |

- `titulo="Cuentas"` pasa el texto literal; `[precio]="1000"` pasa una expresión. Los números, los
  booleanos y los datos del padre van siempre entre corchetes.

**Salidas con `output()`.** Un evento se declara con `output()` y se emite con `emit()`. Quien lo
usa lo escucha con `(pulsado)="abrir()"` y recibe el dato en `$event`.

- No se llama al evento `click` ni como otro evento del navegador: el `click` de dentro sube hasta
  la etiqueta del componente y el evento se ejecutaría dos veces.

**Datos que cambian: `signal()`.** Los datos que cambian se guardan en una señal. Si se guardan en
una propiedad normal, Angular no vuelve a pintar cuando llegan de un `fetch` o de un `setTimeout`.

| Operación | Qué hace |
| --- | --- |
| `contador()` | Lee el valor, en el `.ts` y en el HTML. |
| `contador.set(5)` | Le da un valor nuevo. |
| `contador.update(valor => valor + 10)` | Lo calcula a partir del actual. |
| `computed(() => ...)` | Crea una señal calculada a partir de otras; se lee igual, con paréntesis. |

**Filtros (pipes).** Un pipe formatea el dato al pintarlo. `currency` muestra un número como moneda
y `date` formatea una fecha. Cada pipe se importa en el `imports` del componente que lo usa; si no,
el error es `No pipe found with name 'currency'`.

**Test.** El `.spec.ts` crea el componente con `TestBed.createComponent()`, le pone las entradas
con `componentRef.setInput()`, llama a `fixture.detectChanges()` y comprueba lo que se ve. No se
comprueban el CSS ni las clases internas de Material.

- Para formatear en euros, el `beforeEach` registra el locale con `registerLocaleData(localeEs)` y
  añade el proveedor de `LOCALE_ID` con `es-ES`.

### Componentes de atributo

Un componente normal genera su propia etiqueta (`<mlt-boton>`), y eso tiene dos problemas: no se
puede elegir si genera un `<a>` o un `<button>`, y no se pueden usar los atributos nativos de esa
etiqueta. La solución es un **componente de atributo**: se aplica a una etiqueta nativa.

El botón del sistema de diseño es el ejemplo de referencia y una de las dos piezas que marcan la
convención del proyecto (la otra es el marco de los diálogos):

- **Selector**: `button[boton], a[boton]`. Se aplica cuando un `<button>` o un `<a>` tiene el
  atributo `boton`.
- **Plantilla**: solo `<ng-content>`; no hace falta un `.html`.
- **Función**: la entrada `funcion` admite `normal`, `alternativa` o `peligrosa`.
- **Clases**: una señal calculada compone el bloque y el modificador de la función:
  `c-boton c-boton--funcion-...`.
- **Host**: modifica el atributo `class` de la etiqueta que ha escrito el usuario. Las clases que
  ya tenía no se pierden: Angular añade las nuestras.
- **Encapsulación**: `ViewEncapsulation.None`, para que los estilos del botón sean públicos. Es lo
  que hace Material con sus botones y lo que permite que las clases sean CSS normal.
- **Estilos**: siguen BEM. El bloque es `c-boton` y cada función es un modificador,
  `c-boton--funcion-normal`. Los colores, el radio, el borde y la tipografía salen de los tokens
  `--mlt-sys-*` que se fijan en [Styles](styles.md).

- **No hace falta `output()` para el click**: el `(click)` es el del `<a>` o el `<button>` nativo.
- **Cuidado con el import**: hay que importar `Boton` en el `imports` del componente que lo usa.
  Si se olvida, **no hay ningún error**: para Angular `<a boton>` es un `<a>` normal con un atributo
  que no conoce, y se pinta como un enlace sin estilos.
- **`ViewEncapsulation.None` obliga a BEM**: los estilos llegan a toda la aplicación. Si el botón y
  el panel tuvieran una clase `funcion--normal`, una pisaría a la otra.
- **Test**: se monta un componente anfitrión con `<button boton funcion="peligrosa">` y se comprueba
  que el `<button>` tiene la clase `c-boton--funcion-peligrosa`.

## shared/ui/dialogos

Un diálogo son **dos piezas** que van en la misma carpeta:

- El **componente de contenido**: un componente normal, con su HTML y su TS (y su SCSS solo si lo
  necesita). El HTML es lo que se ve dentro de la ventana, envuelto en `<mlt-dialogo>`.
- El **servicio**: es lo que se llama desde TypeScript. Tiene un método para abrir el diálogo que
  recibe como mínimo la `ConfiguracionDialogo` (título, ancho) y abre el componente con `MatDialog`.

```text
shared/ui/dialogos/
└── <dialogo>/
    ├── <dialogo>.ts
    ├── <dialogo>.html
    ├── <dialogo>-service.ts
    └── <dialogo>.spec.ts
```

El fichero del servicio se llama `<dialogo>-service.ts`, con guion y no con punto. El servicio del
diálogo de movimiento del código actual es `DialogoMovimientoService`, en
`features/cuenta/dialogos/dialogo-movimiento/dialogo-movimiento-service.ts`, y abre el diálogo con
su método `abrir(movimiento, tarjeta)`.

### El marco: mlt-dialogo

El marco se crea **una sola vez** en `shared/ui/componentes/dialogo/`. Da forma de ventana a todos
los diálogos y define `ConfiguracionDialogo`, que los servicios usan para configurar la ventana.

| Parte | Qué hace |
| --- | --- |
| Cabecera | El título obligatorio y el botón de cerrar. |
| Botón de cerrar | Un `matIconButton` con `mat-dialog-close`, porque no lleva texto. |
| Contenido | Un hueco `<ng-content>` para lo que ponga cada diálogo. |

`ConfiguracionDialogo` lleva:

| Campo | Qué es |
| --- | --- |
| `titulo` | El título de la ventana y su etiqueta accesible. |
| `width` | El ancho deseado; si no viene, un valor por defecto del servicio. |
| `maxWidth` | El ancho máximo; si no viene, un valor por defecto del servicio. |

- El componente lleva la clase `c-dialogo`, con `ViewEncapsulation.None`.
- Sus variables y estilos salen de los tokens `--mlt-sys-*`; el contenedor de Material se
  personaliza en `styles/s02_vendor/material/_dialog.scss`, cuyo patrón está en
  [Styles](styles.md).

### Diálogo de mensaje

Solo muestra información. Se cierra con la × o con `Esc`, y el servicio devuelve el `MatDialogRef`.

| Campo de los datos | Qué es |
| --- | --- |
| `titulo` | El título de la ventana. |
| `texto` | El texto que se muestra. |

El servicio abre el componente con los datos, el ancho y el máximo de la configuración, `ariaLabel`
con el título y `autoFocus: 'dialog'`. `maxWidth` va siempre en `vw`, nunca en `%`.

### Diálogo de confirmación

Pregunta antes de una acción que no tiene vuelta atrás. El servicio devuelve `true` solo si se pulsa
el botón de aceptar; cancelar, la ×, `Esc` o el fondo dan `false`.

Lleva los mismos campos que el de mensaje. El servicio abre el componente con `role:
'alertdialog'` y convierte `afterClosed()` en `Promise<boolean>`, que solo da `true` cuando el valor
cerrado es `true`.

La fila de botones es la convención para las acciones de un diálogo: `button boton` con
`mat-dialog-close`, no `matButton`; Cancelar usa la función `alternativa` y cierra con `false`, y
Aceptar la `peligrosa` y cierra con `true`. El botón de cerrar (×) del marco es un `matIconButton`,
porque no lleva texto.

### Cómo se abre desde una página

La página inyecta **el servicio del diálogo**, nunca `MatDialog` ni el componente, y llama a su
método para abrirlo con los datos y la configuración de la ventana.

- Si el resultado no es `true`, no se hace nada: el usuario ha cancelado.
- El diálogo no llama al API: devuelve la decisión y el que lo abrió es el que escribe.
- El servicio devuelve `MatDialogRef` si el diálogo solo informa, y `Promise<boolean>` si pregunta.

### Test de un diálogo

El `.spec.ts` monta el componente con `MAT_DIALOG_DATA` y un `MatDialogRef` de mentira, y comprueba
lo que se ve. No se abre el diálogo de verdad.

## shared/ui/layout

Los layouts colocan a otros componentes y no se ven. Los nombres siguen el bloque `l-` de BEM.

- `mlt-pagina`: el contenedor de una página. No recibe título ni pinta nada propio: envuelve el
  contenido proyectado y cada página coloca dentro su `mlt-titulo` y el resto.
- `mlt-layout-formulario`: coloca etiquetas, campos y botones de un formulario.

Dentro de `mlt-pagina`, lo normal es un `mlt-titulo` con `titulo`, `descripcion`, `icono` (nombre
de icono de Material, por defecto `account_balance`) que se pinta con `mat-icon` dentro de
`c-baldosa`, y `tamano` (`normal` o `xl`); debajo va el contenido de la página.

## shared/common

`common/` es lo propio de esta app que no es una funcionalidad:

- `main-layout`: `mat-sidenav-container` con el menú a la izquierda y el `<router-outlet>` a la
  derecha. En móvil el menú flota (`mode="over"`) y en escritorio se queda fijo (`mode="side"`).
- `cabecera`: `mat-toolbar`, con el menú del usuario en un `mat-menu`.
- `menu-lateral`: `mat-nav-list` con un `<a mat-list-item routerLink="...">` por cada opción.
- `pie`: el pie de la aplicación.
- `login`: una `mlt-tarjeta` con dos `mlt-campo-edicion` y un botón.

El login va fuera de `main-layout`, para que no tenga marco. Las rutas están en
[Arquitectura](arquitectura.md).

## Nombres y dependencias

- Los componentes de `shared/ui/` y `shared/common/` llevan selector `mlt-*`, salvo el botón, que
  es `button[boton], a[boton]`.
- `shared/ui/` solo puede importar de `shared/ui/`. Si un componente conoce un modelo de `api/`, ya
  no es genérico: se va a `features/<funcionalidad>/componentes/`.
- `shared/common/` puede importar de `shared/ui/`, `core/` y `api/`.
- Un componente que solo usa una página se queda en la plantilla de esa página, salvo que necesite
  `.scss` propio: entonces se extrae a `features/<funcionalidad>/componentes/`, porque la página no
  lleva estilo.
- Los componentes de negocio y los diálogos de una funcionalidad están en [Features](features.md).
