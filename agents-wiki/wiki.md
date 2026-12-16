---
description: Carpetas, nombres reservados y formato de cada fichero de la wiki
---

# Cómo funciona esta wiki

La wiki es la carpeta `agents-wiki/` de la raíz del repositorio. Cuenta cómo es ahora
Banco Mislata y por qué, y su fuente es el código: si el código y esta wiki no coinciden,
manda el código y se corrige la wiki.

Aquí no va lo que se prepara antes de programar (especificaciones, diseños, tareas):
eso va en los planes.

## Carpetas

- `dominio/`: qué hace la aplicación y para quién, concepto a concepto. Aquí no se habla de código.
- `back/`: lo técnico del back. No es el código: es su documentación. El código está en `/back` de la raíz.
- `front/`: lo técnico del front. No es el código: es su documentación. El código está en `/front` de la raíz.
- `comun/`: lo técnico que es de los dos.

## Ficheros

- `index.md`: la entrada de la wiki y el único fichero sin frontmatter. Empieza con el título,
  un resumen del proyecto (qué es, para quién, carpetas principales y tecnologías), qué documenta
  la wiki y el enlace a este `wiki.md`; después, todas las páginas agrupadas por carpeta, una por
  línea con su `description`. De cada tema solo se enlaza su `TEMA.md`. Solo hay uno, en la raíz.
- `glosario.md`: las palabras propias de lo que hay en su carpeta, un término por línea y en orden
  alfabético. Como mucho uno por carpeta. Solo las que tienen un sentido propio en el proyecto
  (`disponible`, `retención`, `FUC`), no las genéricas (`endpoint`, `DTO`). El código usa esos
  términos y no sinónimos; si el código y el glosario no coinciden, se avisa al usuario en vez de
  cambiar uno de los dos sin más.
- `ADR.md`: las decisiones de lo que hay en su carpeta. Como mucho uno por carpeta. Cada decisión
  es una sección con contexto, decisión, alternativas descartadas y consecuencias. Solo es un ADR
  lo que no es obvio: hubo una elección de verdad y un porqué que no se deduce del código.
  Numeradas `ADR-01`, `ADR-02`… correlativas y sin reutilizar el número; el título dice la decisión,
  no el asunto; todas vigentes (si una cambia se reescribe, si deja de valer se quita). Se citan
  desde otras páginas: «ADR-02 de `../comun/ADR.md`».
- `TEMA.md`: la entrada de un tema, un asunto que no cabe en una página y se parte en una carpeta
  con su nombre (`back/integraciones/`). Es la única puerta: desde fuera solo se enlaza el `TEMA.md`
  y nada de su carpeta sale en `index.md`. Lo primero tras el título es el índice de todos los
  ficheros del tema, con una frase de lo que contiene cada uno. No contiene otros temas. Sus
  decisiones van en su propio `ADR.md`. Subcarpetas opcionales: `templates/`, `examples/`,
  `references/`, `scripts/` y `assets/`.

## Formato

- Cada página, salvo `index.md`, empieza con un frontmatter que solo lleva su `description`: la
  misma frase que la acompaña en `index.md`. Dice qué contiene la página, no solo de qué trata.
  Si cambia una, se cambia la otra.
- El frontmatter tiene que ser YAML válido: si la frase lleva ` : ` o empieza por un carácter
  especial, va entre comillas.
- Las rutas con `/` inicial parten de la raíz del repositorio (`/agents-wiki/front/arquitectura.md`,
  `/back/src/main/App.java`); sin `/`, de la carpeta del fichero que la contiene (`../comun/ADR.md`);
  con esquema, son una URL. Se usa la forma más corta y clara.
- Solo `[texto](destino)` es un enlace: los `[[wikilinks]]` no lo son.
- Las páginas no pegan código fuente: los nombres, firmas y valores van en línea o en tablas. El
  único bloque de código permitido es un árbol de carpetas en `text`. Si una pieza se copia tal
  cual, se describe como convención, no como ejemplo.
- Cualquier otro fichero es una página sobre un concepto, en minúsculas y con `-` entre palabras
  (`cuenta.md`, `otros-bancos.md`).
- Si algo se puede hacer con un script, se hace con un script y se deja en `scripts/`.

## Mantenimiento

- Al crear, mover o borrar una página, o al cambiar su `description`, se actualiza `index.md`.
- Al añadir o quitar una carpeta de primer nivel o un tema, se actualiza este `wiki.md`.
- Si una carpeta de la wiki no existe, es que no hay nada que contar: al leer se sigue con la
  tarea; al escribir se crea con la primera página y su `index.md`.
