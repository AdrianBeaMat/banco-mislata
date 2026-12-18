package com.bancomislata.modules.ledger.internal.domain.service.impl;

import com.bancomislata.modules.ledger.internal.domain.model.Movimiento;
import com.bancomislata.modules.ledger.internal.domain.repository.MovimientoRepository;
import com.bancomislata.modules.ledger.internal.domain.service.MovimientoService;
import java.util.List;
import org.springframework.stereotype.Service;

/**
 * Implementación de las operaciones de negocio sobre movimientos.
 */
@Service
public class MovimientoServiceImpl implements MovimientoService {

    private final MovimientoRepository movimientoRepository;

    public MovimientoServiceImpl(MovimientoRepository movimientoRepository) {
        this.movimientoRepository = movimientoRepository;
    }

    @Override
    public List<Movimiento> obtenerPorCuenta(Long cuentaId) {
        return movimientoRepository.buscarPorCuenta(cuentaId);
    }
}
