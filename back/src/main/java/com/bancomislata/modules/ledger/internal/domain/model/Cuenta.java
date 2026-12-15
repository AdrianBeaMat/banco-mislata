package com.bancomislata.modules.ledger.internal.domain.model;

import java.math.BigDecimal;

/**
 * Una cuenta bancaria de un cliente. Nunca queda en negativo y no se modifica:
 * el IBAN, el saldo y el disponible los pone el banco.
 */
public record Cuenta(Long id, String iban, BigDecimal saldo, BigDecimal disponible, boolean cerrada) {
}
