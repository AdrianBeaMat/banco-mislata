package com.bancomislata.modules.payments.internal.domain.service;

import com.bancomislata.modules.payments.internal.domain.model.Tarjeta;
import java.util.List;

/**
 * Operaciones de negocio sobre tarjetas.
 */
public interface TarjetaService {

    List<Tarjeta> tarjetasDeCuenta(Long cuentaId);
}
