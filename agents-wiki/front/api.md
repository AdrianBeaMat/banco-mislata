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
- `apiUrl(controller, ...partes)` junta la base, el controller y los trozos de la ruta en una URL.
- `Mensaje` es el tipo común de los mensajes que devuelve el back.
- `mensajesError(error)` saca los mensajes de una respuesta de error para enseñarlos con
  `mlt-mensajes`.

La forma del error la fija el back y se documenta en `../comun/api.md`.

## Servicio de un controller

Un método por consulta. Las lecturas devuelven un `httpResource`; las escrituras, un `Observable`
hecho con `HttpClient`. `HttpResourceRef` es el tipo que devuelve `httpResource`.

El servicio de `CuentaBancariaController` es el ejemplo de referencia:

| Método | Tipo | Qué devuelve |
| --- | --- | --- |
| `getCuentas()` | Lectura | El recurso con la lista de cuentas. |
| `getCuenta(id)` | Lectura por parámetro | El recurso con una cuenta, que se recarga cuando cambia la señal `id`. |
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

El modelo de cuenta bancaria es el ejemplo de referencia:

| Campo | Qué es |
| --- | --- |
| `id` | El identificador que da el back. |
| `iban` | El IBAN visible de la cuenta. |
| `saldo` | El saldo, como `number`. |
| `disponible` | El disponible, como `number`. |
| `cerrada` | Si la cuenta está cerrada. |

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
- La petición se reclama comprobando que su URL acaba en la ruta del controller y se contesta con
  los datos de prueba.
- No se prueba la implementación del servicio, solo el contrato con el back.

## Modo demo (mocks)

Mientras el back no exponga el listado de cuentas ni los movimientos, el front se los sirve con el
interceptor de `api/mock/cuenta-mock.interceptor.ts`, activo con la constante `USAR_MOCKS` que
`app.config.ts` pone en `withInterceptors`. Los datos están en `cuenta-mock.data.ts`.

- El interceptor responde a `GET /cuentas?clienteId=:id` y a `GET /cuentas/:id`, con un pequeño
  retardo para que se vea la carga, y responde 404 con el cuerpo de error del back si la cuenta no
  existe.
- Para volver al back real basta con poner `USAR_MOCKS` a `false`: los servicios y las páginas no
  cambian. Los endpoints previstos son `GET /cuentas?clienteId=:id` y `GET /cuentas/:id` con
  `alias`, `movimientos` (hasta 30) y las tarjetas con `titular` y `caducidad`.

## Views

`api/views/` guarda los modelos que devuelven varios controllers. Existe para que una carpeta de
controller no dependa de otra: si `CuentaBancariaController` y `TransferenciaController` devuelven
el mismo resumen, el modelo va a `views/` y los dos lo importan de allí.

## Pendiente

- `API_BASE_URL` exacto. La forma del error ya está en `../comun/api.md`; hasta fijar la base, los
  valores de `api.ts` son provisionales y van en un solo sitio.
- La lista de controllers reales se fijará con el código del back.
