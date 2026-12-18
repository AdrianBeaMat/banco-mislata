package com.bancomislata.modules.ledger.internal.controller.dto.response;

import java.math.BigDecimal;
import java.util.List;

/**
 * Contrato HTTP del resumen de una cuenta en el listado. Los nombres de campo
 * coinciden con el modelo del front en agents-wiki/front/api.md.
 */
public record CuentaResumenResponse(Long id,
                                     String alias,
                                     String iban,
                                     BigDecimal saldo,
                                     BigDecimal disponible,
                                     boolean cerrada,
                                     List<Tarjeta> tarjetas) {

    public record Tarjeta(Long id, String numero, String estado, BigDecimal limiteDiario) {
    }
}
