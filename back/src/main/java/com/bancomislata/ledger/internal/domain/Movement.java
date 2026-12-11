package com.bancomislata.ledger.internal.domain;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

/**
 * Un importe positivo es un ingreso y uno negativo, un cargo; balance es el saldo que quedó después.
 * merchant, reference, cardId y terminalId solo los llevan los de tarjeta, y transferId, los de transferencia;
 * en los demás son null.
 */
public record Movement(
        UUID id,
        Instant date,
        String concept,
        BigDecimal amount,
        BigDecimal balance,
        String merchant,
        String reference,
        UUID accountId,
        UUID cardId,
        UUID terminalId,
        UUID transferId) {
}
