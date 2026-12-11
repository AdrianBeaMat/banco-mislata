package com.bancomislata.ledger.dto;

import jakarta.validation.constraints.NotBlank;

public record UpdateAccountDto(
        @NotBlank(message = "El número de cuenta es obligatorio.") String iban) {
}
