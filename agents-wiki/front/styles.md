---
description: SASS global, tokens y personalización de Angular Material
---

# Styles

`styles/` es todo el SASS global. Se carga desde `src/styles.scss` y decide el aspecto de la
aplicación: los tokens, los layouts, las clases globales y la personalización de Angular Material.
El código real va en `/front`; aquí están el árbol y las reglas.

## Árbol

```text
styles/
├── s01_utilities/
│   └── _variables.scss          todas las escalas: espacios, colores, tipografía, sombras...
├── s02_vendor/
│   └── material/
│       └── _sistema.scss        el mixin aplicar-sistema() con mat.theme-overrides
│                                (los _card.scss, _table.scss... se añaden cuando haga falta)
├── s03_base/
│   ├── _system-tokens.scss      los --mlt-sys-* de escalas y paletas
│   ├── _semantic-tokens.scss    los --mlt-sys-color-* de los roles
│   └── _reset.scss
├── s04_components/
│   └── _c-baldosa.scss          el único: un bloque c- que usan varios componentes
├── s05_layouts/
│   ├── _l-centrado.scss
│   ├── _l-flex.scss
│   └── _l-rejilla.scss
└── s06_global/
    ├── _g-caja.scss
    ├── _g-color.scss
    ├── _g-espaciado.scss
    └── _g-tipografia.scss
```

## styles.scss

`src/styles.scss` es canónico: carga las carpetas de `styles/` en el orden del árbol, de
`s01_utilities` a `s06_global`, y aplica el tema de Material.

- Importa los mixins y paletas de Angular Material.
- Importa `s01_utilities` con un alias para usar sus escalas.
- Importa las demás carpetas para que sus estilos entren en la hoja global.
- Define el tema con `mat.theme`: una paleta obligatoria, la tipografía con la familia de
  `s01_utilities` y densidad neutra.
- Aplica después `sistema.aplicar-sistema()`, el mixin de `s02_vendor/material/_sistema.scss`,
  que llama a `mat.theme-overrides` con nuestros tokens.

`mat.theme` obliga a darle una paleta, pero `mat.theme-overrides` reescribe después todos los
colores con nuestros tokens, así que **esa paleta no se ve en ningún sitio**. Si cambias la paleta y
la app sigue igual, es por eso: los colores se cambian en `s01_utilities/_variables.scss`.

## s01_utilities

Las escalas de las que salen todos los tokens: espacios, colores, tipografía, sombras, radios y
bordes. Es el único sitio donde se escriben valores; el resto de ficheros usa un
`var(--mlt-sys-...)`.

## s02_vendor

La carpeta que decide el aspecto de Material. `_sistema.scss` cambia con `mat.theme-overrides` los
colores, la tipografía, las esquinas y las sombras de Material por nuestros tokens. No emite estilos
por sí solo: expone el mixin `aplicar-sistema()`, que `styles.scss` llama después de `mat.theme`.

De momento solo existe `_sistema.scss`. Cuando se personalice un componente concreto se añade su
fichero (`_card.scss`, `_table.scss`, `_dialog.scss`...) con su `mat.<componente>-overrides`.

El patrón de todos ellos es el mismo:

- Se importa el paquete de Material.
- Se llama al `*-overrides` del componente dentro del selector `html`.
- Cada valor del mapa sale de un token `--mlt-sys-*`.

Dos ejemplos de las claves que se tocan:

| Fichero | Claves típicas |
| --- | --- |
| `_card.scss` | Color y ancho del borde, sombra del contenedor. |
| `_dialog.scss` | Radio, color y sombra del contenedor. |

El marco de los diálogos (`mlt-dialogo`) está en [Shared](shared.md).

**Nunca se cambian las clases internas de Material** (`.mdc-*`, `.mat-mdc-*`) con nuestro CSS.
Cambian de una versión a otra y el estilo deja de funcionar sin avisar. Todo se cambia con los
`*-overrides`; si solo vale para una parte, se llama al mismo `*-overrides` dentro de un selector.

## s03_base

- `_system-tokens.scss`: los `--mlt-sys-*` de escalas y paletas, generados con bucles desde
  `_variables.scss`.
- `_semantic-tokens.scss`: los `--mlt-sys-color-*` de los roles (principal, peligro, superficie,
  texto...). Los componentes usan estos tokens, no los de la paleta cruda.
- `_reset.scss`: el reset de los elementos HTML.

## s04_components

**Casi vacía.** Un componente con HTML es un componente de Angular y su CSS va en su propio
`.scss`. Aquí solo quedan los bloques `c-` que son solo CSS y los usan varios componentes:
`c-baldosa`, el cuadrado con un icono que sale en los títulos, las tarjetas y la cabecera.

Los componentes de `shared/` llevan su `.scss` en su carpeta. El botón también, pero es un
componente de atributo con `ViewEncapsulation.None`: sus clases `c-boton` son CSS global; el fichero
sigue en la carpeta del componente. Se explica en [Shared](shared.md).

## s05_layouts

Las clases `l-` que colocan componentes: `l-flex`, `l-rejilla`, `l-centrado`. Están llenas y se usan
mucho en las plantillas, porque los componentes de Material no se colocan solos: hay que ponerlos
unos al lado de otros.

El uso típico es una fila alineada a la derecha con un hueco entre piezas, para los botones de
Cancelar y Aceptar de un formulario o de un diálogo.

## s06_global

Las clases `g-` de utilidad global: caja, color, espaciado y tipografía. Se aplican directamente en
las plantillas para ajustar un detalle sin crear un componente.

## Reglas

- Todo valor sale de un token `var(--mlt-sys-...)`; no se escriben colores, tamaños ni sombras
  sueltos en los componentes.
- Un componente con HTML y CSS propio lleva su `.scss` en su carpeta; `s04_components` es solo para
  bloques CSS compartidos.
- Las clases de los componentes siguen BEM con el prefijo `c-`; las de layout, `l-`; las globales,
  `g-`.
- No se tocan las clases internas de Material: se usan los `*-overrides` de `s02_vendor/material/`.
- Los nombres de los tokens están fijados en `_system-tokens.scss` y `_semantic-tokens.scss`; los
  usan el resto de las páginas con `var(--mlt-sys-...)`.
