---
description: "La retención de VISA: qué aparta y cuándo se convierte en cargo"
---

# Retención

Una retención es el dinero que VISA aparta al autorizar un pago con tarjeta. La crea VISA.

Guarda el identificador de operación de VISA (idOperacion), la fecha, el importe, la tarjeta, el comercio y la referencia de la tienda.

## Qué efecto tiene

La retención baja el **disponible**, no el saldo, y **no es un movimiento**. Mientras está pendiente, el cliente la ve como tal.

Cuando llega el cargo de VISA con el mismo idOperacion, la retención desaparece y se convierte en el movimiento del cargo, que baja el saldo.

## Qué se comprueba antes de retener

Antes de retener se comprueba, en este orden:

1. Que la tarjeta existe.
2. Que no está caducada, bloqueada ni cancelada.
3. Que el CVV coincide.
4. Que hay disponible.
5. Que no se pasa el límite diario.

Se responde el primer motivo que falla y no se toca nada.

Si VISA repite una retención con el mismo idOperacion, no se retiene dos veces y se responde lo mismo que la primera vez.

## Páginas relacionadas

- [Tarjeta](tarjeta.md): la tarjeta sobre la que se retiene.
- [Comercio](comercio.md): el comercio que cobra.
- [Movimiento](movimiento.md): en qué se convierte la retención cuando llega el cargo.
- [Cobro con tarjeta](cobro-con-tarjeta.md): el proceso completo.
