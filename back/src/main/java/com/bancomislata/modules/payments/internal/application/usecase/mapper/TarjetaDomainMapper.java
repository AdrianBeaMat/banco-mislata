package com.bancomislata.modules.payments.internal.application.usecase.mapper;

import com.bancomislata.modules.payments.internal.application.usecase.dto.response.ObtenerTarjetasCuentaResponse;
import com.bancomislata.modules.payments.internal.domain.model.Tarjeta;
import java.util.List;
import org.springframework.stereotype.Component;

/**
 * Mapper de la frontera domain del caso de uso ObtenerTarjetasCuenta:
 * transforma los modelos del dominio en el DTO de salida del caso de uso.
 */
@Component
public class TarjetaDomainMapper {

    public ObtenerTarjetasCuentaResponse aResponse(List<Tarjeta> tarjetas) {
        List<ObtenerTarjetasCuentaResponse.Tarjeta> detalle = tarjetas.stream()
                .map(this::aTarjeta)
                .toList();

        return new ObtenerTarjetasCuentaResponse(detalle);
    }

    private ObtenerTarjetasCuentaResponse.Tarjeta aTarjeta(Tarjeta tarjeta) {
        return new ObtenerTarjetasCuentaResponse.Tarjeta(
                tarjeta.id(), numeroEnmascarado(tarjeta.numero()), tarjeta.estado().name(), tarjeta.limiteDiario());
    }

    private String numeroEnmascarado(String numero) {
        if (numero == null || numero.length() < 10) {
            return "****";
        }
        return numero.substring(0, 6)
                + "*".repeat(numero.length() - 10)
                + numero.substring(numero.length() - 4);
    }
}
