package com.bancomislata.modules.payments.internal.application.usecase.dto.response;

import java.math.BigDecimal;
import java.util.List;

/**
 * Salida del caso de uso ObtenerTarjetasCuenta: las tarjetas de una cuenta,
 * con el número ya enmascarado.
 */
public record ObtenerTarjetasCuentaResponse(List<Tarjeta> tarjetas) {

    public record Tarjeta(Long id, String numero, String estado, BigDecimal limiteDiario) {
    }
}
