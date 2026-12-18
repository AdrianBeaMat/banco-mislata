package com.bancomislata.modules.ledger.internal.application.usecase.mapper;

import com.bancomislata.modules.ledger.internal.application.usecase.dto.response.ObtenerDetalleCuentaResponse;
import com.bancomislata.modules.ledger.internal.application.usecase.dto.response.ObtenerListadoCuentasResponse;
import com.bancomislata.modules.ledger.internal.domain.model.Cuenta;
import com.bancomislata.modules.ledger.internal.domain.model.Movimiento;
import com.bancomislata.modules.payments.external.dto.response.TarjetaResponse;
import java.util.List;
import org.springframework.stereotype.Component;

/**
 * Mapper de los casos de uso de cuentas: transforma la cuenta del dominio, sus
 * movimientos y las tarjetas del contrato de payments en las respuestas de los
 * casos de uso (el detalle y el resumen del listado).
 */
@Component
public class CuentaDomainMapper {

    public ObtenerDetalleCuentaResponse aResponse(Cuenta cuenta, List<Movimiento> movimientos, List<TarjetaResponse> tarjetas) {
        List<ObtenerDetalleCuentaResponse.Tarjeta> detalle = tarjetas.stream()
                .map(this::aTarjeta)
                .toList();

        List<ObtenerDetalleCuentaResponse.Movimiento> detalleMovimientos = movimientos.stream()
                .map(this::aMovimiento)
                .toList();

        return new ObtenerDetalleCuentaResponse(
                cuenta.id(), cuenta.alias(), cuenta.iban(), cuenta.saldo(), cuenta.disponible(), cuenta.cerrada(),
                detalle, detalleMovimientos);
    }

    public ObtenerListadoCuentasResponse.CuentaResumen aResumen(Cuenta cuenta, List<TarjetaResponse> tarjetas) {
        List<ObtenerListadoCuentasResponse.Tarjeta> resumen = tarjetas.stream()
                .map(this::aTarjetaResumen)
                .toList();

        return new ObtenerListadoCuentasResponse.CuentaResumen(
                cuenta.id(), cuenta.alias(), cuenta.iban(), cuenta.saldo(), cuenta.disponible(), cuenta.cerrada(),
                resumen);
    }

    private ObtenerDetalleCuentaResponse.Tarjeta aTarjeta(TarjetaResponse tarjeta) {
        return new ObtenerDetalleCuentaResponse.Tarjeta(
                tarjeta.id(), tarjeta.numero(), tarjeta.estado(), tarjeta.limiteDiario());
    }

    private ObtenerDetalleCuentaResponse.Movimiento aMovimiento(Movimiento movimiento) {
        return new ObtenerDetalleCuentaResponse.Movimiento(
                movimiento.id(), movimiento.fecha(), movimiento.concepto(), movimiento.importe(),
                movimiento.saldoResultante(), movimiento.tipo(), movimiento.tarjetaId(), movimiento.comercio(),
                movimiento.referencia(), movimiento.destinatario(), movimiento.ibanDestino());
    }

    private ObtenerListadoCuentasResponse.Tarjeta aTarjetaResumen(TarjetaResponse tarjeta) {
        return new ObtenerListadoCuentasResponse.Tarjeta(
                tarjeta.id(), tarjeta.numero(), tarjeta.estado(), tarjeta.limiteDiario());
    }
}
