package com.bancomislata.modules.ledger.internal.application.usecase.impl;

import com.bancomislata.modules.ledger.internal.application.usecase.dto.request.ObtenerListadoCuentasRequest;
import com.bancomislata.modules.ledger.internal.application.usecase.dto.response.ObtenerListadoCuentasResponse;
import com.bancomislata.modules.ledger.internal.application.usecase.interfaz.UseCase;
import com.bancomislata.modules.ledger.internal.application.usecase.mapper.CuentaDomainMapper;
import com.bancomislata.modules.ledger.internal.domain.model.Cuenta;
import com.bancomislata.modules.ledger.internal.domain.service.CuentaService;
import com.bancomislata.modules.payments.external.PaymentsApi;
import java.util.List;
import org.springframework.stereotype.Component;

/**
 * Caso de uso que compone el listado de cuentas de un cliente: las cuentas del
 * módulo ledger y, para cada una, las tarjetas que devuelve la API del módulo
 * payments.
 */
@Component("obtenerListadoCuentasUseCase")
public class ObtenerListadoCuentasUseCaseImpl implements UseCase<ObtenerListadoCuentasRequest, ObtenerListadoCuentasResponse> {

    private final CuentaService cuentaService;
    private final PaymentsApi paymentsApi;
    private final CuentaDomainMapper cuentaDomainMapper;

    public ObtenerListadoCuentasUseCaseImpl(CuentaService cuentaService,
                                            PaymentsApi paymentsApi,
                                            CuentaDomainMapper cuentaDomainMapper) {
        this.cuentaService = cuentaService;
        this.paymentsApi = paymentsApi;
        this.cuentaDomainMapper = cuentaDomainMapper;
    }

    @Override
    public ObtenerListadoCuentasResponse execute(ObtenerListadoCuentasRequest request) {
        List<Cuenta> cuentas = cuentaService.listarPorCliente(request.clienteId());

        List<ObtenerListadoCuentasResponse.CuentaResumen> resumenes = cuentas.stream()
                .map(cuenta -> cuentaDomainMapper.aResumen(cuenta, paymentsApi.tarjetasDeCuenta(cuenta.id())))
                .toList();

        return new ObtenerListadoCuentasResponse(resumenes);
    }
}
