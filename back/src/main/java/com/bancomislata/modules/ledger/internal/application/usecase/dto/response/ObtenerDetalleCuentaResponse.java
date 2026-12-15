package com.bancomislata.modules.ledger.internal.application.usecase.dto.response;

import java.math.BigDecimal;
import java.util.List;

/**
 * Salida del caso de uso ObtenerDetalleCuenta: la cuenta y sus tarjetas,
 * compuestas con la API del módulo payments.
 */
public record ObtenerDetalleCuentaResponse(Long id,
                                           String iban,
                                           BigDecimal saldo,
                                           BigDecimal disponible,
                                           boolean cerrada,
                                           List<Tarjeta> tarjetas) {

    public record Tarjeta(Long id, String numero, String estado, BigDecimal limiteDiario) {
    }
}
