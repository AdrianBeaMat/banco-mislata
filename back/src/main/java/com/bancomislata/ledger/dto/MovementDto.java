package com.bancomislata.ledger.dto;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

/** Los campos que no corresponden al tipo de movimiento van a null. */
public record MovementDto(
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
