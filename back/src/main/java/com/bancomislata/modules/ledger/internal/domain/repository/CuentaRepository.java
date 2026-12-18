package com.bancomislata.modules.ledger.internal.domain.repository;

import com.bancomislata.modules.ledger.internal.domain.model.Cuenta;
import java.util.List;
import java.util.Optional;

/**
 * Operaciones de acceso a datos de cuentas que el dominio necesita.
 * Su implementación vive en la capa persistence.
 */
public interface CuentaRepository {

    Optional<Cuenta> buscarPorId(Long id);

    List<Cuenta> buscarPorCliente(Long clienteId);
}
