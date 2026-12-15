package com.bancomislata.modules.payments.external;

import com.bancomislata.modules.payments.external.dto.response.TarjetaResponse;
import java.util.List;

/**
 * Contrato público del módulo payments para otros módulos.
 */
public interface PaymentsApi {

    /**
     * Las tarjetas de una cuenta, con su número enmascarado, su estado y su límite diario.
     */
    List<TarjetaResponse> tarjetasDeCuenta(Long cuentaId);
}
