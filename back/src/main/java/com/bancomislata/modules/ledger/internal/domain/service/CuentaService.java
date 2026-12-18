package com.bancomislata.modules.ledger.internal.domain.service;

import com.bancomislata.modules.ledger.internal.domain.model.Cuenta;
import java.util.List;

/**
 * Operaciones de negocio sobre cuentas.
 */
public interface CuentaService {

    Cuenta obtenerCuenta(Long id);

    List<Cuenta> listarPorCliente(Long clienteId);
}
