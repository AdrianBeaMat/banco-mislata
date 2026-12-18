package com.bancomislata.modules.ledger.internal.domain.service.impl;

import com.bancomislata.modules.ledger.internal.domain.exception.CuentaNoEncontradaException;
import com.bancomislata.modules.ledger.internal.domain.model.Cuenta;
import com.bancomislata.modules.ledger.internal.domain.repository.CuentaRepository;
import com.bancomislata.modules.ledger.internal.domain.service.CuentaService;
import java.util.List;
import org.springframework.stereotype.Service;

/**
 * Implementación de las operaciones de negocio sobre cuentas.
 */
@Service
public class CuentaServiceImpl implements CuentaService {

    private final CuentaRepository cuentaRepository;

    public CuentaServiceImpl(CuentaRepository cuentaRepository) {
        this.cuentaRepository = cuentaRepository;
    }

    @Override
    public Cuenta obtenerCuenta(Long id) {
        return cuentaRepository.buscarPorId(id)
                .orElseThrow(() -> new CuentaNoEncontradaException(id));
    }

    @Override
    public List<Cuenta> listarPorCliente(Long clienteId) {
        return cuentaRepository.buscarPorCliente(clienteId);
    }
}
