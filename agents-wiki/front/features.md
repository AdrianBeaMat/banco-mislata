---
description: Páginas, rutas, componentes y diálogos de cada funcionalidad
---

# Features

`features/` tiene una carpeta por **funcionalidad del menú**, en singular. Dentro van hasta tres
carpetas, cada una con una subcarpeta por componente y solo si tiene algo:

| Carpeta | Qué va | Selector |
| --- | --- | --- |
| `paginas/` | Las que crea el router y el fichero `<funcionalidad>.routes.ts` | No |
| `dialogos/` | Los que se abren con `MatDialog.open`, cada uno con su `-service.ts` | No |
| `componentes/` | Componentes de negocio reutilizables | `mlt-*` |

Esta página fija el contrato y los patrones; el código real va en `/front`.

## Árbol

```text
features/
├── cuenta/
│   ├── paginas/
│   │   ├── cuenta.routes.ts
│   │   ├── cuenta-listado/
│   │   │   ├── cuenta-listado.ts
│   │   │   ├── cuenta-listado.html
│   │   │   └── cuenta-listado.spec.ts
│   │   └── cuenta-detalle/
│   ├── dialogos/
│   │   └── dialogo-cerrar-cuenta/
│   └── componentes/
│       └── cuenta-bancaria-ficha/          mlt-cuenta-bancaria-ficha
├── transferencia/
│   └── paginas/
│       ├── transferencia.routes.ts
│       ├── transferencia-listado/
│       └── transferencia-formulario/
└── administracion/                         subfuncionalidades
    ├── cliente/
    │   └── paginas/
    │       ├── cliente.routes.ts
    │       └── cliente-listado/
    └── comercio/
        └── paginas/
            ├── comercio.routes.ts
            └── comercio-formulario/
```

- Las **URL** van en plural y kebab-case: `/cuentas`, `/transferencias`, `/cuentas/:id`.
- Las **carpetas** van en singular: `features/cuenta/`.
- Una **subfuncionalidad** es una parte con su propia opción de menú (Administración › Clientes) y
  lleva su carpeta con sus propias `paginas/`, `dialogos/` y `componentes/`.
- Una funcionalidad puede usar los `componentes/` y los `dialogos/` de otra; las `paginas/` de otra
  no se importan nunca: se llega a ellas navegando.

## paginas

Una página es lo que crea el router. **No lleva selector, no lleva `.scss`** y no se importa desde
otra página: se llega a ella navegando.

```text
paginas/<nombre>/
├── <nombre>.ts
├── <nombre>.html
└── <nombre>.spec.ts
```

La plantilla envuelve todo en `<mlt-pagina>`, que es solo un contenedor; dentro va `<mlt-titulo>`
con su icono, descripción y tamaño, y debajo el resto de componentes de `shared/ui` y Material.

### Patrón de listado

La página pide el recurso a `api/` y lo pasa a `mlt-recurso`, que muestra la carga y los errores y
entrega los datos a su hijo.

| Parte | Qué hace |
| --- | --- |
| Servicio de `api/` | Se inyecta en la página. |
| Recurso | Se guarda en un campo: `api.getCuentas(clienteId)` o `api.getTransferencias()`. |
| `mlt-recurso` | Recibe `[recurso]` y `[error]` y decide si pinta carga, error o contenido. |
| `mlt-tabla` | Pinta los datos con `[datos]`, `[pulsable]` y `(filaPulsada)`; una `<mlt-columna>` por columna. |
| `abrir(fila)` | Navega a la página de detalle o de formulario con su `id`. |

- El recurso se guarda en un campo, no se crea en la plantilla: cada lectura de la plantilla
  volvería a lanzar la petición.
- `mlt-recurso` entrega los datos al `<ng-template let-datos>` proyectado; los mensajes de error se
  pasan ya convertidos con `mensajesError()` porque `shared/ui` no importa de `api/`.
- Con los datos, la tabla pinta una `<mlt-columna>` por columna; cada una declara `campo`,
  `titulo`, `tipo` (`texto`, `moneda` o `importe`) y los flags `destacada`, `secundaria` y
  `numerico`. El HTML de la página no repite el `matColumnDef` de Material.
- Pulsar una fila navega a la página de detalle o de formulario con su `id` o abre el diálogo
  correspondiente.

### Patrón de formulario

| Campo de ejemplo | Validación |
| --- | --- |
| `ibanDestino` | Obligatorio. |
| `importe` | Obligatorio y mayor que cero. |

- El formulario se construye con `FormBuilder` en su variante no nula; las validaciones son del
  formulario, no del `.html`.
- `guardar()` marca el formulario como tocado si es inválido; si no, llama a un método de escritura
  de la api, que devuelve un `Observable`.
- El error se enseña con `mensajesError()` y `mlt-mensajes`.
- Si todo va bien, se navega a la página de listado. La página no recarga el recurso a mano: al
  volver, el recurso se crea de nuevo.

### Parámetros de ruta

El `id` llega por la URL (`/cuentas/:id`) y se enlaza a una entrada de la página gracias a
`withComponentInputBinding()` del router. La entrada se convierte a número con `numberAttribute` y
se pasa como señal a la api, que recarga el recurso cuando cambia.

| Parte | Qué hace |
| --- | --- |
| `input.required<number, string>({ transform: numberAttribute })` | Recibe el parámetro `id` de la URL y lo convierte a número. |
| Señal calculada de la página | Valida el `id` y lo deja en `undefined` si no es un número positivo. |
| Servicio de `api/` | Recibe la señal `id` y recarga el recurso cuando cambia. |

### Reglas de una página

- Nada de `.scss` en una página: si necesita aspecto propio, se extrae esa parte a un componente de
  negocio con su `.scss` (ADR-04 de [ADR.md](ADR.md)).
- Una página no importa otra página ni conoce sus rutas: navega por URL.
- Una página no llama a dos controllers para pintar una tabla: si el back no da el dato junto, se
  pide un `views/` o se compone en el back.
- El `.spec.ts` monta la página con `provideHttpClientTesting()` y los datos de prueba, y comprueba
  que pide los datos a su api. El patrón está en [Api](api.md) y en [Shared](shared.md).

## Rutas

Las rutas de las páginas de una funcionalidad van en su `paginas/<funcionalidad>.routes.ts`,
relativas a la ruta de la funcionalidad. La carga es **eager** según ADR-02 de [ADR.md](ADR.md):
el fichero importa arriba la clase de cada página y la asigna con `component`, sin `loadChildren`
ni `loadComponent`.

```text
<funcionalidad>.routes.ts
├── ''      el listado
└── :id     el detalle, cuando lo hay
```

- `''` es el listado y `:id`, el detalle. El orden importa: `''` va antes que `:id`.
- La clase se exporta con el nombre en PascalCase del fichero: `CuentaListado`.
- `app.routes.ts`, en la raíz de `app/`, importa arriba las rutas de cada funcionalidad y las
  incluye con `children`. El código y los guards están en [Arquitectura](arquitectura.md).
- En `cuenta.routes.ts`, `cuenta-listado` aún no existe: `''` redirige a `'1'` como demo y `:id`
  abre `CuentaDetalle`. Crear `cuenta-listado` queda pendiente.

## componentes

Los componentes de `features/<funcionalidad>/componentes/` son los que conocen el negocio y se
reutilizan entre páginas o entre funcionalidades. Son los únicos componentes de `features` con
`.scss` propio: es la parte de la pantalla que es solo de esta app y Material no tiene nada
parecido.

El componente `mlt-cuenta-bancaria-ficha` es el ejemplo de referencia:

| Parte | Qué hace |
| --- | --- |
| Entrada `cuenta` | Obligatoria; recibe el modelo `CuentaResumen`. |
| Plantilla | Muestra el IBAN, el saldo y el disponible; si la cuenta está cerrada, lo avisa. |
| `.scss` | Solo lo propio de la ficha; el aspecto general sale de los layouts y tokens de [Styles](styles.md). |

- El componente no pide datos: los recibe por una entrada. Quien pide es la página o el diálogo.
- Las reglas de creación (`input()`, `output()`, `signal()`, pipes) están en [Shared](shared.md).

## dialogos

Los diálogos de una funcionalidad conocen su negocio y van en `features/<funcionalidad>/dialogos/`.
Son las mismas dos piezas que los diálogos genéricos: componente de contenido y `-service.ts`. Las
reglas del marco, de `ConfiguracionDialogo`, de la fila de botones y de los tests están en
[Shared](shared.md).

El diálogo `dialogo-cerrar-cuenta` es el ejemplo de referencia:

| Campo de los datos | Qué es |
| --- | --- |
| `titulo` | El título de la ventana. |
| `cuenta` | La cuenta que se va a cerrar. |

| Método del servicio | Qué hace |
| --- | --- |
| `open(configuracion, cuenta)` | Abre el diálogo y devuelve `true` solo si se pulsa Cerrar cuenta. |

- El texto explica la consecuencia: una cuenta cerrada ya no opera y la operación no se puede
  deshacer.
- Los botones siguen la convención de los diálogos: Cancelar con `false` y Cerrar cuenta con
  `true`.
- En el código actual, el diálogo implementado es `dialogo-movimiento`: su servicio es
  `dialogo-movimiento-service.ts` (`DialogoMovimientoService`), abre con `abrir(movimiento, tarjeta)`,
  pasa los datos con `MAT_DIALOG_DATA` y devuelve el `MatDialogRef`.

### Cómo se abre

La página inyecta el servicio del diálogo, no `MatDialog`, y espera el resultado.

- Si el resultado no es `true`, no se hace nada: el usuario ha cancelado.
- Si es `true`, la página llama a `api.cerrarCuenta(id)` y navega al listado cuando termina.
- El diálogo no llama al API: devuelve la decisión y el que lo abrió es el que escribe.
- El ancho se fija en el servicio; el resto del aspecto, en `mlt-dialogo`.

## Dependencias

- `features/` puede importar de `shared/`, `api/` y de los `componentes/` y `dialogos/` de otra
  funcionalidad.
- Las `paginas/` de otra funcionalidad no se importan nunca: se llega a ellas navegando.
- Un componente que solo usa una página se queda en la plantilla de esa página, salvo que necesite
  `.scss` propio: entonces se extrae a `componentes/`.

## Pendiente

- Crear `cuenta-listado` y sustituir la redirección demo de `/cuentas` (`''` → `'1'`).
- La lista de funcionalidades reales y sus rutas, que se fijará con el código.
- Si `clientarea` y `backoffice` son dos aplicaciones o dos zonas de la misma SPA. Si son dos, cada
  una tiene su `app.routes.ts` y su `main-layout`; si es una, el menú y los guards deciden qué se
  ve.
