package com.bancomislata.modules.ledger.internal.application.usecase.impl;

import com.bancomislata.modules.ledger.internal.application.usecase.dto.request.ObtenerDetalleCuentaRequest;
import com.bancomislata.modules.ledger.internal.application.usecase.dto.response.ObtenerDetalleCuentaResponse;
import com.bancomislata.modules.ledger.internal.application.usecase.interfaz.UseCase;
import com.bancomislata.modules.ledger.internal.application.usecase.mapper.CuentaDomainMapper;
import com.bancomislata.modules.ledger.internal.domain.model.Cuenta;
import com.bancomislata.modules.ledger.internal.domain.service.CuentaService;
import com.bancomislata.modules.payments.external.PaymentsApi;
import com.bancomislata.modules.payments.external.dto.response.TarjetaResponse;
import java.util.List;
import org.springframework.stereotype.Component;

/**
 * Caso de uso que compone el detalle de la cuenta: la cuenta del módulo ledger
 * y las tarjetas que devuelve la API del módulo payments.
 */
@Component("obtenerDetalleCuentaUseCase")
public class ObtenerDetalleCuentaUseCaseImpl implements UseCase<ObtenerDetalleCuentaRequest, ObtenerDetalleCuentaResponse> {

    private final CuentaService cuentaService;
    private final PaymentsApi paymentsApi;
    private final CuentaDomainMapper cuentaDomainMapper;

    public ObtenerDetalleCuentaUseCaseImpl(CuentaService cuentaService,
                                           PaymentsApi paymentsApi,
                                           CuentaDomainMapper cuentaDomainMapper) {
        this.cuentaService = cuentaService;
        this.paymentsApi = paymentsApi;
        this.cuentaDomainMapper = cuentaDomainMapper;
    }

    @Override
    public ObtenerDetalleCuentaResponse execute(ObtenerDetalleCuentaRequest request) {
        Cuenta cuenta = cuentaService.obtenerCuenta(request.cuentaId());

        List<TarjetaResponse> tarjetas = paymentsApi.tarjetasDeCuenta(request.cuentaId());

        return cuentaDomainMapper.aResponse(cuenta, tarjetas);
    }
}
