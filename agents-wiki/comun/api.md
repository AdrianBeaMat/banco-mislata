---
description: "El contrato REST entre el front y el back: URLs, estados HTTP, formato de los errores y CORS"
---

# La API REST

Cómo hablan el front y el back, y lo que el front puede suponer de las respuestas. Los endpoints
concretos están en los controllers del back; aquí solo van las reglas comunes.

## URLs y datos

- Un recurso por recurso de negocio, en plural y kebab-case (`/cuentas`, `/tarjetas`), y el
  elemento por su clave (`/cuentas/{id}`).
- Las peticiones y las respuestas son JSON. Lo que viaja son los DTO públicos del módulo
  (ver [la arquitectura del back](../back/arquitectura.md)).
- Operaciones: `GET` de la colección y del elemento, `POST` para crear o ejecutar una acción
  (cerrar una cuenta, cancelar una tarjeta) y `PUT` para modificar. No hay `DELETE`: en el banco
  nada se borra de verdad.

## Estados

| Estado | Cuándo |
|--------|--------|
| 200 | Lectura o modificación correcta, con el DTO |
| 201 | Creación correcta: el cuerpo es el DTO creado y la cabecera `Location` apunta a su URL |
| 400 | Datos que incumplen una regla del dominio, o cuerpo ausente o que no es un JSON válido |
| 404 | El elemento pedido no existe |

## Formato de los errores

Toda respuesta de error (400 y 404) lleva el mismo cuerpo, con al menos un mensaje:
`{"mensaje": "La cuenta no tiene saldo suficiente."}`.

Los mensajes están en español y están pensados para mostrarse tal cual a la persona usuaria: el
front no los reinterpreta ni los traduce, solo los pinta con `mlt-mensajes` (ver
[la API del front](../front/api.md)). El estado HTTP dice el tipo de error y `mensaje` dice qué ha
pasado. El front acepta tanto `mensaje` (el formato actual del back) como `mensajes` (array) por
compatibilidad. Los produce el `@RestControllerAdvice` del módulo (hoy, `GlobalExceptionHandler` en
`ledger`), que traduce las excepciones del dominio.

## CORS

El back todavía no configura CORS. Cuando se haga, aceptará el origen del front en desarrollo,
`http://localhost:4200`, con los métodos `GET`, `POST`, `PUT` y `OPTIONS`, y expondrá la cabecera
`Location`.

## Autenticación

Hoy no hay: ningún endpoint pide login y los casos de uso aún no comprueban políticas de acceso.
El diseño de la sesión está en [Core](../front/core.md).
