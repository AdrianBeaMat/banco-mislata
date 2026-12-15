# Banco Mislata — front

SPA en Angular 22 con Angular Material. Consume la API del back que está en `../back`.

## Modo demo (mocks)

Mientras el back no tenga los endpoints de listado de cuentas ni de movimientos, el front se
sirve los datos con un interceptor de mock en `src/app/api/mock/`. Con los mocks activos **no
hace falta arrancar el back**. Para volver al back real, en
`src/app/api/mock/cuenta-mock.interceptor.ts` se pone `USAR_MOCKS = false`.

Los datos demo son dos cuentas del cliente `1` (Cuenta principal y Cuenta de ahorro), tres
tarjetas y 30/12 movimientos.

## Arrancar el front

```bash
npm install
npm start
```

- Inicio (cuentas y tarjetas): `http://localhost:4200/inicio`
- Detalle de una cuenta: `http://localhost:4200/cuentas/1`
- Error (la cuenta no existe): `http://localhost:4200/cuentas/999`

El servidor de desarrollo usa `proxy.conf.json`: las llamadas a `/api/...` se reenvían a
`http://localhost:8080/...`, así que no hace falta tocar el CORS del back.

## Arrancar el back (opcional con mocks activos)

El back todavía guarda los datos en memoria y no usa base de datos. El perfil
`local` desactiva las auto-configuraciones de JPA y Flyway para que arranque
sin MariaDB:

```bash
cd ../back
mvn -DskipTests package
java -jar target/banco-0.0.1-SNAPSHOT.jar --spring.profiles.active=local
```

Queda en `http://localhost:8080`. El endpoint que ya existe es `GET /cuentas/1`.

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm start` | Servidor de desarrollo en `http://localhost:4200`. |
| `npm run build` | Build de producción en `dist/mlt-front`. |
| `npm test` | Tests unitarios con Vitest. |

## Estructura

La estructura, las convenciones y las decisiones están en
`../agents-wiki/front/`. Lo implementado hoy:

- `features/inicio/paginas/inicio/`: resumen del cliente con sus cuentas y sus tarjetas.
- `features/cuenta/paginas/cuenta-detalle/`: dinero de la cuenta, tarjetas físicas y movimientos
  con «Ver más» y diálogo de detalle.
- `features/cuenta/componentes/`: `mlt-cuenta-bancaria-ficha` y `mlt-tarjeta-fisica`.
- `features/cuenta/dialogos/dialogo-movimiento/`: diálogo con el detalle de un movimiento.
- `api/cuenta/` y `api/mock/`: servicio del controller, modelos e interceptor de demostración.
- `shared/ui/`: página, título, mensajes, carga, campo, tabla y botón.
