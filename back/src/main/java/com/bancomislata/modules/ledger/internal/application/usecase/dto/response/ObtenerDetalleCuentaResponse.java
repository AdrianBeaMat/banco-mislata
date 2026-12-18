package com.bancomislata.modules.ledger.internal.application.usecase.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Salida del caso de uso ObtenerDetalleCuenta: la cuenta, sus tarjetas
 * (compuestas con la API del módulo payments) y sus movimientos.
 */
public record ObtenerDetalleCuentaResponse(Long id,
                                           String alias,
                                           String iban,
                                           BigDecimal saldo,
                                           BigDecimal disponible,
                                           boolean cerrada,
                                           List<Tarjeta> tarjetas,
                                           List<Movimiento> movimientos) {

    public record Tarjeta(Long id, String numero, String estado, BigDecimal limiteDiario) {
    }

    public record Movimiento(Long id,
                             LocalDateTime fecha,
                             String concepto,
                             BigDecimal importe,
                             BigDecimal saldoResultante,
                             String tipo,
                             Long tarjetaId,
                             String comercio,
                             String referencia,
                             String destinatario,
                             String ibanDestino) {
    }
}
