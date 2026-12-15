package com.bancomislata.modules.payments.external.dto.response;

import java.math.BigDecimal;

/**
 * DTO público del contrato entre módulos: una tarjeta tal y como la ve otro módulo.
 */
public record TarjetaResponse(Long id, String numero, String estado, BigDecimal limiteDiario) {
}
