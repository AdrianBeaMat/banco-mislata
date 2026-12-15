package com.bancomislata.modules.payments.internal.application.usecase.impl;

import com.bancomislata.modules.payments.internal.application.usecase.dto.request.ObtenerTarjetasCuentaRequest;
import com.bancomislata.modules.payments.internal.application.usecase.dto.response.ObtenerTarjetasCuentaResponse;
import com.bancomislata.modules.payments.internal.application.usecase.interfaz.UseCase;
import com.bancomislata.modules.payments.internal.application.usecase.mapper.TarjetaDomainMapper;
import com.bancomislata.modules.payments.internal.domain.model.Tarjeta;
import com.bancomislata.modules.payments.internal.domain.service.TarjetaService;
import java.util.List;
import org.springframework.stereotype.Component;

/**
 * Caso de uso que obtiene las tarjetas de una cuenta.
 */
@Component("obtenerTarjetasCuentaUseCase")
public class ObtenerTarjetasCuentaUseCaseImpl implements UseCase<ObtenerTarjetasCuentaRequest, ObtenerTarjetasCuentaResponse> {

    private final TarjetaService tarjetaService;
    private final TarjetaDomainMapper tarjetaDomainMapper;

    public ObtenerTarjetasCuentaUseCaseImpl(TarjetaService tarjetaService,
                                            TarjetaDomainMapper tarjetaDomainMapper) {
        this.tarjetaService = tarjetaService;
        this.tarjetaDomainMapper = tarjetaDomainMapper;
    }

    @Override
    public ObtenerTarjetasCuentaResponse execute(ObtenerTarjetasCuentaRequest request) {
        List<Tarjeta> tarjetas = tarjetaService.tarjetasDeCuenta(request.cuentaId());

        return tarjetaDomainMapper.aResponse(tarjetas);
    }
}
