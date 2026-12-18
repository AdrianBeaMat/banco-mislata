package com.bancomislata.modules.ledger.internal.controller.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Contrato HTTP del detalle de la cuenta. Los nombres de campo coinciden con el
 * modelo del front en agents-wiki/front/api.md.
 */
public record CuentaDetalleResponse(Long id,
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
