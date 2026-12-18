# Banco Mislata — front

SPA en Angular 21.2 con Angular Material. Consume la API del back que está en `../back`.

## Arrancar el front

```bash
npm install
npm start
```

- Inicio (cuentas y tarjetas): `http://localhost:4200/inicio`
- Detalle de una cuenta: `http://localhost:4200/cuentas/1`
- Error (la cuenta no existe): `http://localhost:4200/cuentas/999`

El servidor de desarrollo usa `proxy.conf.json`: las llamadas a `/api/...` se reenvían a
`http://localhost:8080/...`, así que no hace falta tocar el CORS del back. Antes de arrancar el
front tienen que estar levantados el back y su MariaDB (sección siguiente): sin ellos las
llamadas a `/api` fallan.

## Arrancar el back

El back guarda los datos en MariaDB (Docker), que hay que levantar antes de arrancarlo. Flyway
crea y siembra el esquema al arrancar:

```bash
cd ../back
docker compose up -d
mvn spring-boot:run
```

MariaDB queda en `localhost:3307` y el back en `http://localhost:8080`. Los endpoints que consume
el front son `GET /cuentas?clienteId=1` (listado) y `GET /cuentas/{id}` (detalle).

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
- `api/cuenta/`: servicio del controller y modelos de las cuentas.
- `shared/ui/`: página, título, mensajes, carga, campo, tabla y botón.
