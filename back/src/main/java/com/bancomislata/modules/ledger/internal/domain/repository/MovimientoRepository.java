package com.bancomislata.modules.ledger.internal.domain.repository;

import com.bancomislata.modules.ledger.internal.domain.model.Movimiento;
import java.util.List;

/**
 * Operaciones de acceso a datos de movimientos que el dominio necesita.
 * Su implementación vive en la capa persistence.
 */
public interface MovimientoRepository {

    List<Movimiento> buscarPorCuenta(Long cuentaId);
}
