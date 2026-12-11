package com.bancomislata.ledger.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/** Aquí solo se comprueba que los datos vienen; las reglas de negocio están en el dominio. */
public record CreateAccountDto(
        @NotBlank(message = "El número de cuenta es obligatorio.") String iban,
        @NotNull(message = "El saldo inicial es obligatorio.") BigDecimal initialBalance) {
}
