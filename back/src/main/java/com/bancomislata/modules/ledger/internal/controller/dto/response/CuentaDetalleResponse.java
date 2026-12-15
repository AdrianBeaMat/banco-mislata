package com.bancomislata.modules.ledger.internal.controller.dto.response;

import java.math.BigDecimal;
import java.util.List;

/**
 * Contrato HTTP del detalle de la cuenta. Los nombres de campo coinciden con el
 * modelo del front en agents-wiki/front/api.md.
 */
public record CuentaDetalleResponse(Long id,
                                    String iban,
                                    BigDecimal saldo,
                                    BigDecimal disponible,
                                    boolean cerrada,
                                    List<Tarjeta> tarjetas) {

    public record Tarjeta(Long id, String numero, String estado, BigDecimal limiteDiario) {
    }
}
