package com.bancomislata.modules.ledger.internal.domain.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Un movimiento del libro de una cuenta: cada ingreso o gasto que la afecta,
 * con el saldo que deja tras aplicarse. Puede venir de una tarjeta o, si no,
 * de una transferencia con destinatario o IBAN destino.
 */
public record Movimiento(
        Long id, Long cuentaId, LocalDateTime fecha, String concepto, BigDecimal importe, BigDecimal saldoResultante,
        String tipo, Long tarjetaId, String comercio, String referencia, String destinatario, String ibanDestino) {
}
