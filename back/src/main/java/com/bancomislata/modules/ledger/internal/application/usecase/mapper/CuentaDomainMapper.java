package com.bancomislata.modules.ledger.internal.application.usecase.mapper;

import com.bancomislata.modules.ledger.internal.application.usecase.dto.response.ObtenerDetalleCuentaResponse;
import com.bancomislata.modules.ledger.internal.domain.model.Cuenta;
import com.bancomislata.modules.payments.external.dto.response.TarjetaResponse;
import java.util.List;
import org.springframework.stereotype.Component;

/**
 * Mapper del caso de uso ObtenerDetalleCuenta: transforma la cuenta del dominio
 * y las tarjetas del contrato de payments en la respuesta del caso de uso.
 */
@Component
public class CuentaDomainMapper {

    public ObtenerDetalleCuentaResponse aResponse(Cuenta cuenta, List<TarjetaResponse> tarjetas) {
        List<ObtenerDetalleCuentaResponse.Tarjeta> detalle = tarjetas.stream()
                .map(this::aTarjeta)
                .toList();

        return new ObtenerDetalleCuentaResponse(
                cuenta.id(), cuenta.iban(), cuenta.saldo(), cuenta.disponible(), cuenta.cerrada(), detalle);
    }

    private ObtenerDetalleCuentaResponse.Tarjeta aTarjeta(TarjetaResponse tarjeta) {
        return new ObtenerDetalleCuentaResponse.Tarjeta(
                tarjeta.id(), tarjeta.numero(), tarjeta.estado(), tarjeta.limiteDiario());
    }
}
