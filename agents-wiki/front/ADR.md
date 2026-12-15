---
description: Decisiones del front y las alternativas que se descartaron
---

# Decisiones del front

Solo está lo que no se deduce del código: cada apartado tuvo una elección de verdad y una
alternativa razonable que se descartó. Si una decisión cambia, se reescribe su apartado; si deja de
valer, se quita. Los números no se reutilizan.

## ADR-01 — La carpeta `api/` espeja los controllers del back

**Contexto.** El back expone un controller por recurso y el front necesita consumirlos. Hay que
decidir qué se agrupa en un servicio y dónde van los modelos que devuelven varios.

**Decisión.** Una carpeta por controller, en kebab-case y sin `Controller`
(`cuenta-bancaria/` → `CuentaBancariaController`), con su `<controller>-api.ts`, su `.spec.ts` y sus
`.model.ts`. Lo común a toda la API va en `api/api.ts` y lo que devuelven varios controllers, en
`api/views/`.

**Alternativas descartadas.**

- *Una carpeta por pantalla.* La misma llamada se escribe dos veces y una pantalla que cambia de
  sitio se lleva su servicio.
- *Una sola carpeta con todos los servicios.* Se acaba en un fichero por endpoint, sin relación con
  el back.
- *Un modelo por endpoint.* El mismo recurso se declara varias veces con nombres distintos.

**Consecuencias.** Si dos controllers devuelven lo mismo, el modelo va a `views/` y ninguna carpeta
de controller importa de otra. Un cambio de nombre en un controller del back obliga a renombrar la
carpeta. El detalle está en [Api](api.md); la forma del error se documenta en `../comun/api.md`.

## ADR-02 — Un fichero de rutas por funcionalidad

**Contexto.** Las rutas pueden estar todas en `app.routes.ts` o repartidas por las funcionalidades.

**Decisión.** Cada funcionalidad tiene su `<funcionalidad>.routes.ts` junto a sus `paginas/`, y
`app.routes.ts` la carga con `loadChildren`. `app.routes.ts` solo conoce funcionalidades, el login
y el marco.

**Alternativas descartadas.**

- *Todas las rutas en `app.routes.ts`.* El fichero crece con cada página y cada funcionalidad toca
  el mismo fichero.
- *Un fichero de rutas por página.* Demasiados ficheros y ninguna vista de conjunto de la
  funcionalidad.

**Consecuencias.** Para añadir una página solo se toca su funcionalidad. Las páginas se cargan con
`loadComponent` y la funcionalidad entera con `loadChildren`, así que el arranque no descarga
páginas que no se visitan. El detalle está en [Features](features.md) y [Arquitectura](arquitectura.md).

## ADR-03 — Material pone los componentes; `mlt-*` solo cuando aporta

**Contexto.** Angular Material ya trae tabla, tarjeta, campo, menú y diálogo. Envolverlos todos en
un componente propio añade una capa entre la plantilla y la librería.

**Decisión.** Se usa Material directamente. Solo se crea un `mlt-*` en dos casos: cuando Material
no tiene nada parecido (título de página, mensajes, campo de lectura) y cuando el mismo bloque de
Material se repite en muchas páginas (tabla, tarjeta, campo de edición, diálogo).

**Alternativas descartadas.**

- *Envolver todos los componentes de Material.* Dos API para lo mismo y una capa que hay que
  mantener en cada actualización de Material.
- *No envolver nada.* Cada tabla repite su `matColumnDef`, su cabecera y sus celdas.

**Consecuencias.** `mat-icon` y `mat-progress-bar` se usan directamente en las plantillas. Un
`mlt-*` que solo envuelve un componente de Material sin aportar nada se quita. El detalle está en
[Shared](shared.md). Los botones son la excepción: no usan `matButton`, sino el componente de
atributo de ADR-06.

## ADR-04 — Las páginas no llevan `.scss`

**Contexto.** Una página puede necesitar ajustes de aspecto propios.

**Decisión.** Las páginas solo llevan `.ts` y `.html`. Lo que necesiten se resuelve con los layouts
globales y los tokens de `styles/`, o se extrae a un componente de negocio con su `.scss`.

**Alternativas descartadas.**

- *Un `.scss` por página.* Estilos dispersos que nadie reutiliza y que se saltan los tokens.
- *Un único `.scss` global para todas las páginas.* Crece sin control y mezcla pantallas.

**Consecuencias.** Hay que pensar qué parte de la pantalla es reutilizable antes de escribirla. Un
cambio de aspecto se hace en `styles/` o en el componente de negocio, nunca en la página. El
detalle está en [Features](features.md).

## ADR-05 — Las funcionalidades van en singular y las URL en plural

**Contexto.** El nombre de una carpeta y el de la URL no tienen por qué coincidir.

**Decisión.** `features/` usa el nombre del concepto, en singular (`cuenta`, `tarjeta`), y las URL
van en plural y kebab-case (`/cuentas`, `/tarjetas`). Un recurso que no se cuenta se queda igual en
las dos.

**Alternativas descartadas.**

- *El mismo nombre en las dos.* `/cuenta` para una lista de cuentas confunde concepto y colección.
- *Plural también en las carpetas.* Una carpeta por colección cuando lo que se organiza es el
  concepto.

**Consecuencias.** La ruta de una funcionalidad se escribe a mano en `app.routes.ts` y no se deduce
del nombre de la carpeta. El menú usa la URL, no el nombre de la carpeta. El detalle está en
[Features](features.md).

## ADR-06 — El botón es un componente de atributo

**Contexto.** Un componente `<boton>` genera su propia etiqueta. Así no se puede elegir si genera
un `<a>` o un `<button>` y no se pueden usar los atributos nativos de esa etiqueta, como
`routerLink`, `href` o `type`.

**Decisión.** El botón es un componente de atributo: se aplica a una etiqueta nativa con
`selector: 'button[boton], a[boton]'`, usa una plantilla en línea con `<ng-content>`, pone sus
clases en el **host** con `host` y `computed()`, y declara `ViewEncapsulation.None` para que sus
estilos sean CSS normal. Las clases siguen BEM: `c-boton`, `c-boton--funcion-peligrosa`.

**Alternativas descartadas.**

- *Mantener `<boton>`.* Se pierden los atributos nativos y hay que duplicar el componente para
  enlaces y para botones.
- *Usar `matButton`.* El botón es la pieza con la que se construye el sistema de diseño y necesita
  su propio CSS con tokens; `matButton` se queda corto.
- *Dos componentes, `<boton>` y `<boton-enlace>`.* Dos APIs para lo mismo y el problema de los
  atributos nativos sigue en el primero.

**Consecuencias.** El botón funciona en las etiquetas nativas `<a>` y `<button>` y conserva las
clases que el usuario escriba en el host. No hace falta `output()` para el click: se usa el
`(click)` nativo. Hay
que importar `Boton` en el `imports` de quien lo usa; si se olvida, no hay error y el botón se pinta
sin estilos. El detalle está en [Shared](shared.md).
