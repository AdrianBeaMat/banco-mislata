package com.bancomislata.modules.ledger.internal.controller.mappers;

import com.bancomislata.modules.ledger.internal.controller.dto.response.CuentaDetalleResponse;
import com.bancomislata.modules.ledger.internal.controller.dto.response.CuentaResumenResponse;
import com.bancomislata.modules.ledger.internal.application.usecase.dto.response.ObtenerDetalleCuentaResponse;
import com.bancomislata.modules.ledger.internal.application.usecase.dto.response.ObtenerListadoCuentasResponse;
import java.util.List;
import org.springframework.stereotype.Component;

/**
 * Mapper de frontera HTTP del controller de cuentas: transforma la salida de
 * los casos de uso en los DTO HTTP de respuesta.
 */
@Component
public class CuentaHttpMapper {

    public CuentaDetalleResponse aRespuestaHttp(ObtenerDetalleCuentaResponse detalle) {
        List<CuentaDetalleResponse.Tarjeta> tarjetas = detalle.tarjetas().stream()
                .map(tarjeta -> new CuentaDetalleResponse.Tarjeta(
                        tarjeta.id(), tarjeta.numero(), tarjeta.estado(), tarjeta.limiteDiario()))
                .toList();

        List<CuentaDetalleResponse.Movimiento> movimientos = detalle.movimientos().stream()
                .map(movimiento -> new CuentaDetalleResponse.Movimiento(
                        movimiento.id(), movimiento.fecha(), movimiento.concepto(), movimiento.importe(),
                        movimiento.saldoResultante(), movimiento.tipo(), movimiento.tarjetaId(), movimiento.comercio(),
                        movimiento.referencia(), movimiento.destinatario(), movimiento.ibanDestino()))
                .toList();

        return new CuentaDetalleResponse(
                detalle.id(), detalle.alias(), detalle.iban(), detalle.saldo(), detalle.disponible(),
                detalle.cerrada(), tarjetas, movimientos);
    }

    public List<CuentaResumenResponse> aRespuestaHttp(ObtenerListadoCuentasResponse listado) {
        return listado.cuentas().stream()
                .map(cuenta -> {
                    List<CuentaResumenResponse.Tarjeta> tarjetas = cuenta.tarjetas().stream()
                            .map(tarjeta -> new CuentaResumenResponse.Tarjeta(
                                    tarjeta.id(), tarjeta.numero(), tarjeta.estado(), tarjeta.limiteDiario()))
                            .toList();

                    return new CuentaResumenResponse(
                            cuenta.id(), cuenta.alias(), cuenta.iban(), cuenta.saldo(), cuenta.disponible(),
                            cuenta.cerrada(), tarjetas);
                })
                .toList();
    }
}
