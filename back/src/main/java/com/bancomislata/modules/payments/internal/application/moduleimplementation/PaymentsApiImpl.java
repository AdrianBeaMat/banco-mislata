package com.bancomislata.modules.payments.internal.application.moduleimplementation;

import com.bancomislata.modules.payments.external.PaymentsApi;
import com.bancomislata.modules.payments.external.dto.response.TarjetaResponse;
import com.bancomislata.modules.payments.internal.application.usecase.dto.request.ObtenerTarjetasCuentaRequest;
import com.bancomislata.modules.payments.internal.application.usecase.dto.response.ObtenerTarjetasCuentaResponse;
import com.bancomislata.modules.payments.internal.application.usecase.interfaz.UseCase;
import java.util.List;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;

/**
 * Implementación de la interfaz de módulo PaymentsApi. Delega en un caso de uso
 * y transforma el contrato externo del módulo con los DTO de application.
 */
@Component
public class PaymentsApiImpl implements PaymentsApi {

    private final UseCase<ObtenerTarjetasCuentaRequest, ObtenerTarjetasCuentaResponse> obtenerTarjetasCuentaUseCase;

    public PaymentsApiImpl(
            @Qualifier("obtenerTarjetasCuentaUseCase")
            UseCase<ObtenerTarjetasCuentaRequest, ObtenerTarjetasCuentaResponse> obtenerTarjetasCuentaUseCase) {
        this.obtenerTarjetasCuentaUseCase = obtenerTarjetasCuentaUseCase;
    }

    @Override
    public List<TarjetaResponse> tarjetasDeCuenta(Long cuentaId) {
        ObtenerTarjetasCuentaResponse respuesta =
                obtenerTarjetasCuentaUseCase.execute(new ObtenerTarjetasCuentaRequest(cuentaId));

        return respuesta.tarjetas().stream()
                .map(this::aContratoExterno)
                .toList();
    }

    private TarjetaResponse aContratoExterno(ObtenerTarjetasCuentaResponse.Tarjeta tarjeta) {
        return new TarjetaResponse(
                tarjeta.id(), tarjeta.numero(), tarjeta.estado(), tarjeta.limiteDiario());
    }
}
