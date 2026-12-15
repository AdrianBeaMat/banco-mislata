package com.bancomislata.modules.ledger.internal.controller.mappers;

import com.bancomislata.modules.ledger.internal.controller.dto.response.CuentaDetalleResponse;
import com.bancomislata.modules.ledger.internal.application.usecase.dto.response.ObtenerDetalleCuentaResponse;
import java.util.List;
import org.springframework.stereotype.Component;

/**
 * Mapper de frontera HTTP del controller de cuentas: transforma la salida del
 * caso de uso en el DTO HTTP de respuesta.
 */
@Component
public class CuentaMapper {

    public CuentaDetalleResponse aRespuestaHttp(ObtenerDetalleCuentaResponse detalle) {
        List<CuentaDetalleResponse.Tarjeta> tarjetas = detalle.tarjetas().stream()
                .map(tarjeta -> new CuentaDetalleResponse.Tarjeta(
                        tarjeta.id(), tarjeta.numero(), tarjeta.estado(), tarjeta.limiteDiario()))
                .toList();

        return new CuentaDetalleResponse(
                detalle.id(), detalle.iban(), detalle.saldo(), detalle.disponible(), detalle.cerrada(), tarjetas);
    }
}
