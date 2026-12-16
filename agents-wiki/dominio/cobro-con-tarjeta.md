---
description: "El cobro con tarjeta de principio a fin: retención, cargo y abono"
---

# Cobro con tarjeta

El cobro con tarjeta es el proceso por el que un cliente paga en un comercio y el dinero llega a la cuenta de ese comercio. VISA es quien lo coordina con el banco.

## El proceso

1. VISA comprueba el comercio por su FUC y recibe su nombre y sus terminales.
2. VISA pide al banco de la tarjeta que retenga el importe. El banco comprueba lo que tiene que comprobar y responde si autoriza el pago o no.
3. Cuando llega el cargo de VISA con el mismo idOperacion, la retención se convierte en un movimiento que baja el saldo de la cuenta de la tarjeta.
4. Cuando llega el abono de VISA, se ingresa el importe en la cuenta del comercio.

Si el que paga y el comercio son del mismo banco, el banco hace los cuatro pasos.

## Lo que no falla y lo que no se repite

Los mensajes de cargo y abono de VISA no fallan: lo que había que comprobar se comprobó al retener.

Lo repetido no se hace dos veces: si llega otra vez el mismo idOperacion, no se vuelve a retener ni a cargar.

## Páginas relacionadas

- [Retención](retencion.md): qué aparta VISA y cuándo se convierte en cargo.
- [Tarjeta](tarjeta.md): con qué paga el cliente.
- [Comercio](comercio.md): quién cobra y en qué cuenta.
- [Movimiento](movimiento.md): el cargo y el abono que deja el cobro.
