package com.bancomislata.modules.ledger.internal.domain.service;

import com.bancomislata.modules.ledger.internal.domain.model.Movimiento;
import java.util.List;

/**
 * Operaciones de negocio sobre movimientos.
 */
public interface MovimientoService {

    List<Movimiento> obtenerPorCuenta(Long cuentaId);
}
