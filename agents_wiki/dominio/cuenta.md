---
description: Qué es una cuenta bancaria, las reglas de su número y de su saldo, qué se puede hacer con ella y qué supone cerrarla.
---

# Cuenta

Una cuenta bancaria tiene un **número**, un **saldo** y sus [movimientos](movimiento.md), es de una **persona cliente** y está **abierta** o **cerrada**.

Aún no hay login ni gestión de clientes: todas las cuentas son de una misma persona cliente de ejemplo, y quien usa la aplicación las ve y gestiona todas.

## El número

- Es un IBAN español: `ES` y 22 cifras, con los dígitos de control correctos.
- Se puede escribir con espacios y en minúsculas; se guarda siempre sin espacios y en mayúsculas.
- No puede haber dos cuentas con el mismo número, aunque una esté cerrada.

## El saldo

El saldo es siempre la suma de los importes de los movimientos de la cuenta. Por eso **no se puede editar**: si se cambiara a mano, dejaría de cuadrar con ellos.

Solo se elige al crear la cuenta, con el **saldo inicial**:

- Es obligatorio, no puede ser negativo, tiene dos decimales como máximo y no pasa de 999.999.999.999,99.
- Si es mayor que 0, la cuenta empieza con un movimiento de concepto «Saldo inicial» por ese importe.
- Si es 0, la cuenta empieza sin movimientos.

## Qué se puede hacer

La aplicación se abre en la lista de cuentas, con el número y el saldo de cada una. Desde ella se puede:

- **Consultar** todas las cuentas, también las cerradas, o el detalle de una, con sus movimientos.
- **Crear** una cuenta, que empieza abierta, con su número y su saldo inicial.
- **Cambiar** su número, que es lo único que se puede cambiar, mientras esté abierta.
- **Cerrar** la cuenta, tenga el saldo que tenga. Antes se pide confirmación, porque no tiene vuelta atrás.

## Cerrar una cuenta

Las cuentas **no se borran, se cierran**: si se borraran, se perderían sus movimientos. Una cuenta cerrada:

- Conserva su número, su saldo y sus movimientos, y se sigue pudiendo consultar.
- No se puede cambiar ni admite movimientos nuevos.
- No se puede volver a abrir. Cerrarla otra vez no es un error: no cambia nada.
