package com.bancomislata.modules.payments.internal.domain.repository;

import com.bancomislata.modules.payments.internal.domain.model.Tarjeta;
import java.util.List;

/**
 * Operaciones de acceso a datos de tarjetas que el dominio necesita.
 * Su implementación vive en la capa persistence.
 */
public interface TarjetaRepository {

    List<Tarjeta> buscarPorCuenta(Long cuentaId);
}
