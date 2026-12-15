package com.bancomislata.modules.payments.internal.domain.model;

import java.math.BigDecimal;

/**
 * Una tarjeta ligada a una cuenta: lo que se paga con ella se resta de esa cuenta.
 */
public record Tarjeta(Long id, Long cuentaId, String numero, EstadoTarjeta estado, BigDecimal limiteDiario) {
}
