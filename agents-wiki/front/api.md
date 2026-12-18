---
description: Servicios que hablan con el back, modelos y views
---

# Api

`api/` refleja el API del back: una carpeta por controller Java, en kebab-case y sin `Controller`.
No tiene interfaz: aquí no hay componentes. El código real va en `/front`; esta página fija el
contrato.

## Árbol

```text
api/
├── api.ts                        común a toda la API
├── <controller>/                 CuentaBancariaController → cuenta-bancaria/
│   ├── <controller>-api.ts
│   ├── <controller>-api.spec.ts
│   └── <modelo>.model.ts
└── views/                        modelos que devuelven varios controllers
    └── <modelo>.model.ts
```

| Fichero | Qué contiene |
| --- | --- |
| `api.ts` | `API_BASE_URL`, `apiUrl()`, `mensajesError()` y los tipos comunes. |
| `<controller>-api.ts` | El servicio del controller: un método por consulta. |
| `<controller>-api.spec.ts` | El test que comprueba la URL de cada consulta. |
| `<modelo>.model.ts` | Una interfaz por recurso, con los campos del DTO del back. |
| `views/<modelo>.model.ts` | Un modelo que devuelven varios controllers. |

## api.ts

Lo común a toda la API. Toda URL del front se monta con `apiUrl()`, nunca con una cadena suelta:
así un cambio de base se hace en un sitio.

- `API_BASE_URL` es la base de todas las llamadas. De momento vale `/api`, pero se ajustará a
  `../comun/api.md`.
- `apiUrl(...partes)` junta la base y las partes de la ruta con `/`, codificando cada parte con
  `encodeURIComponent`. Solo normaliza las barras finales de la base, sin aplicar `replace` sobre
  toda la URL, para no romper una `API_BASE_URL` absoluta (`https://...`). Ejemplo:
  `apiUrl('cuentas', 1)` devuelve `/api/cuentas/1`.
- `CuerpoError` es el tipo común del cuerpo de error del back, con `mensaje` o `mensajes`.
- `mensajesError(error)` saca los mensajes de una respuesta de error para enseñarlos con
  `mlt-mensajes`; entiende `mensajes`, `mensaje`, un cuerpo de texto y respuestas sin cuerpo o sin
  conexión.

La forma del error la fija el back y se documenta en `../comun/api.md`.

## Servicio de un controller

Un método por consulta. Las lecturas devuelven un `httpResource`; las escrituras, un `Observable`
hecho con `HttpClient`. `HttpResourceRef` es el tipo que devuelve `httpResource`.

El servicio del controller de cuentas es el ejemplo de referencia (`api/cuenta/cuenta-api.ts`,
clase `CuentaApi`):

| Método | Tipo | Qué devuelve |
| --- | --- | --- |
| `getCuentas()` | Lectura | El recurso con la lista de cuentas; recibe la señal `clienteId` y pide `/api/cuentas?clienteId=:id`. |
| `getCuenta(id)` | Lectura por parámetro | El recurso con una cuenta; recibe la señal `id`, pide `/api/cuentas/:id` y se recarga cuando cambia. |
| `crearCuenta(datos)` | Escritura | El `Observable` con la cuenta creada. |
| `cerrarCuenta(id)` | Escritura | El `Observable` que confirma el cierre. |

- El recurso se crea en el momento de llamar al método, así que la llamada va en el constructor o
  en el campo de la página o el componente, no dentro de un bucle.
- `httpResource` es la forma de leer datos: da el valor, el estado de carga y el error, y se vuelve
  a lanzar cuando cambia la señal de la que depende. Es lo que recibe `mlt-recurso`.
- Las escrituras (`POST`, `PUT`, `DELETE`) no van con `httpResource`: se hacen con `HttpClient` y
  se devuelve el `Observable` al componente que las dispara.
- El servicio no guarda estado ni transforma la respuesta: eso es del componente o de
  `mlt-recurso`.
- `providedIn: 'root'` siempre: un servicio compartido por todas las páginas de su controller.

## Modelos

Una interfaz por recurso, con los mismos campos que el DTO del back y con los mismos nombres. No se
añaden campos que el back no envía ni se renombran.

Los modelos de cuenta viven en `api/cuenta/cuenta.model.ts`: `CuentaResumen`, `CuentaDetalle`,
`Movimiento` y `TarjetaCuenta`. `CuentaResumen` es el ejemplo de referencia; `CuentaDetalle` lo
extiende con `movimientos`.

| Campo | Qué es |
| --- | --- |
| `id` | El identificador que da el back. |
| `alias` | El nombre visible de la cuenta. |
| `iban` | El IBAN visible de la cuenta. |
| `saldo` | El saldo, como `number`. |
| `disponible` | El disponible, como `number`. |
| `cerrada` | Si la cuenta está cerrada. |
| `tarjetas` | Las tarjetas asociadas a la cuenta. |

- Los importes llegan como `number`; el formato lo pone la plantilla con `currency`, no el modelo.
- Si un modelo lo devuelven dos controllers, va a `views/` y ninguna carpeta de controller importa
  de otra.
- Si el back devuelve un DTO distinto para el listado y para el detalle, hay dos modelos en la
  misma carpeta.
- El DTO de una petición (`<modelo>Request`) se declara en el mismo `.model.ts` y solo si hay
  escritura. Para crear una cuenta, lleva el IBAN y el saldo inicial.

## Test

Cada servicio lleva su `.spec.ts`, que comprueba que cada método pide la URL que toca con
`HttpTestingController`.

- Los proveedores de test son el cliente HTTP real y el cliente de pruebas.
- Para las lecturas con `httpResource` hay que dejar avanzar la petición con `TestBed.tick()` y
  esperar a que la aplicación quede estable.
- La petición se reclama con la URL exacta de la consulta y se contesta con los datos de prueba.
- `api.spec.ts` cubre `apiUrl()` (incluida la codificación de partes) y `mensajesError()`;
  `cuenta-api.spec.ts` cubre `getCuentas()` y `getCuenta(id)`.
- No se prueba la implementación del servicio, solo el contrato con el back.

## El back real

El front consume siempre el back real: no hay datos locales de reserva. El servidor de desarrollo
reenvía `/api` a `http://localhost:8080` con `front/proxy.conf.json`, que además quita el prefijo
`/api`; el back y su MariaDB tienen que estar levantados antes de arrancar el front, o las
llamadas a `/api` fallan.

El contrato REST de los endpoints de hoy —`GET /cuentas?clienteId={id}` y `GET /cuentas/{id}`—,
con sus estados y el formato de los errores, está en `../comun/api.md`.

## Views

`api/views/` guarda los modelos que devuelven varios controllers. Existe para que una carpeta de
controller no dependa de otra: si `CuentaBancariaController` y `TransferenciaController` devuelven
el mismo resumen, el modelo va a `views/` y los dos lo importan de allí.

## Pendiente

- `API_BASE_URL` exacto. La forma del error ya está en `../comun/api.md`; hasta fijar la base, los
  valores de `api.ts` son provisionales y van en un solo sitio.
- La lista de controllers reales se fijará con el código del back.
