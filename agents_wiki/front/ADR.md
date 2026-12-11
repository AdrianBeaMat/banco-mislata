---
description: Decisiones de la arquitectura del front y por qué.
---

# ADR del front

Las decisiones de arquitectura que toma el front, con su contexto, las alternativas que se descartaron y sus consecuencias. Cómo queda la arquitectura resultante está en [la arquitectura del front](arquitectura.md).

## ADR-01 · Los componentes los pone Angular Material, y los mlt-* solo cuando aportan

### Contexto

El front (Angular + Angular Material) tiene que pintar tablas, tarjetas, campos de formulario, menús o diálogos. Programar esos componentes propios duplica lo que Material ya ofrece y obliga a mantener dos APIs para lo mismo: la de Material por dentro y la propia por fuera. Pero tampoco conviene envolver cada componente de Material en uno propio sin más: una capa que no aporta nada es una capa más que mantener y que leer.

### Decisión

**Los componentes los pone Angular Material.** Las plantillas de `shared/` usan los `mat-*` directamente; las de `features/` los reciben ya envueltos, salvo `mat-icon` y `mat-progress-bar`, que se usan tal cual. Se crea un componente propio (`mlt-*`, en `shared/ui/componentes/`) solo cuando:

- **Material no lo tiene**: el título de una página, los mensajes de error o un campo de solo lectura (`mlt-titulo`, `mlt-mensajes`, `mlt-campo-lectura`).
- **El mismo código de Material se repite en muchas páginas**: la tabla, la tarjeta, el campo de edición, la carga o el marco del diálogo (`mlt-tabla`, `mlt-tarjeta`, `mlt-campo-edicion`, `mlt-cargando`, `mlt-recurso`, `mlt-dialogo`). El criterio es que envolverlo quita trabajo, como `mlt-tabla`, que convierte un `matColumnDef` por columna en una línea por columna.

### Alternativas descartadas

- **Un componente propio por cada componente de Material** (un `mlt-icono` que por dentro sea un `mat-icon`): no aporta nada —esconde la API de Material sin facilitar su uso— y multiplica el código que mantener: cada componente nuevo de Material tendría su envoltorio, su test y su documentación para seguir haciendo lo mismo.

### Consecuencias

- `shared/ui/componentes/` tiene **pocos componentes**: solo hay `mlt-*` donde Material no llega o donde se quita repetición.
- El conocimiento de Material se concentra en `shared/`: una página solo compone `mlt-*` y no sabe qué componente de Material hay debajo, así que cambiar ese componente no toca las páginas.

## ADR-02 · mlt-recurso recibe por inyección cómo se leen los errores

### Contexto

`mlt-recurso` enseña los mensajes de error que devuelve el servidor, y la función que los saca de la respuesta es de `api/`, que es quien conoce su formato. Pero `mlt-recurso` está en `shared/ui/`, que es genérico y no puede importar de `api/`.

### Decisión

`shared/ui/` define el token `MENSAJES_ERROR`, una función que convierte un error en una lista de mensajes, con un mensaje general por defecto. La app da la suya una sola vez, en `app.config.ts`.

### Alternativas descartadas

- **Importar la función de `api/`**: `shared/ui/` pasaría a conocer esta app y dejaría de poder llevarse a otra.
- **Pasar la función, o los mensajes, en cada `<mlt-recurso>`**: habría que repetirlo en todas las páginas, y la que lo olvidara no enseñaría los mensajes del servidor.

### Consecuencias

- Si la app no da su función, nada falla: se ve el mensaje general en lugar del que envía el servidor.
- Un cambio en el formato de los errores no toca `shared/ui/`.

## ADR-03 · Las lecturas devuelven httpResource y las escrituras, Promise

### Contexto

Los servicios de `api/` leen datos y también los crean y los cambian. `httpResource` da a `mlt-recurso` la carga, los errores y los datos ya hechos, pero lanza la petición de forma reactiva: él decide cuándo, la repite si cambia un signal del que depende y puede cancelar la que está en marcha.

### Decisión

Los métodos que leen devuelven un `httpResource`. Los que crean o cambian algo devuelven una `Promise`, con `HttpClient` y `firstValueFrom`.

### Alternativas descartadas

- **`httpResource` también para las escrituras**: una escritura tiene que salir una sola vez, cuando la persona usuaria la pide, y no se puede repetir ni cancelar porque cambie un signal.

### Consecuencias

- Los errores de una escritura no los enseña `mlt-recurso`: los captura y los enseña la página ([la arquitectura del front](arquitectura.md#los-errores-de-una-escritura)).
- Una escritura no actualiza lo que ya se había leído: si sigue en pantalla, la página lo recarga.

---

Fuentes:

- [DIW · Angular: Estructura de carpetas](https://logongas.es/doku.php?id=clase:daw:diw:angular-estructura-carpetas)
