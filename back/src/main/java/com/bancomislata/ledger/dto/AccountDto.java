package com.bancomislata.ledger.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record AccountDto(UUID id, String iban, BigDecimal balance, boolean closed, UUID clientId) {
}
