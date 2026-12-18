package com.bancomislata.modules.ledger.internal.application.usecase.dto.response;

import java.math.BigDecimal;
import java.util.List;

/**
 * Salida del caso de uso ObtenerListadoCuentas: el resumen de las cuentas del
 * cliente con sus tarjetas, compuestas con la API del módulo payments.
 */
public record ObtenerListadoCuentasResponse(List<CuentaResumen> cuentas) {

    public record CuentaResumen(Long id,
                                String alias,
                                String iban,
                                BigDecimal saldo,
                                BigDecimal disponible,
                                boolean cerrada,
                                List<Tarjeta> tarjetas) {
    }

    public record Tarjeta(Long id, String numero, String estado, BigDecimal limiteDiario) {
    }
}
