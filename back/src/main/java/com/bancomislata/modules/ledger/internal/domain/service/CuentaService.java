package com.bancomislata.modules.ledger.internal.domain.service;

import com.bancomislata.modules.ledger.internal.domain.model.Cuenta;

/**
 * Operaciones de negocio sobre cuentas.
 */
public interface CuentaService {

    Cuenta obtenerCuenta(Long id);
}
