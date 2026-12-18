package com.bancomislata.modules.ledger.internal.persistence.repository.impl;

import com.bancomislata.modules.ledger.internal.domain.model.Movimiento;
import com.bancomislata.modules.ledger.internal.domain.repository.MovimientoRepository;
import com.bancomislata.modules.ledger.internal.persistence.dao.MovimientoDao;
import com.bancomislata.modules.ledger.internal.persistence.repository.mapper.MovimientoMapper;
import java.util.List;
import org.springframework.stereotype.Repository;

/**
 * Implementación de {@link MovimientoRepository} sobre base de datos: delega la
 * lectura en {@link MovimientoDao} (la implementación JPA consulta MariaDB) y
 * convierte las entidades devueltas al modelo de dominio con
 * {@link MovimientoMapper}, que es el único sitio de la capa donde se hace esa
 * conversión.
 */
@Repository
public class MovimientoRepositoryImpl implements MovimientoRepository {

    private final MovimientoDao movimientoDao;
    private final MovimientoMapper movimientoMapper;

    /**
     * Crea el repositorio con el DAO y el mapper que sirve Spring.
     *
     * @param movimientoDao DAO de acceso a la tabla {@code movimiento}
     * @param movimientoMapper conversor entre entidad JPA y modelo de dominio
     */
    public MovimientoRepositoryImpl(MovimientoDao movimientoDao, MovimientoMapper movimientoMapper) {
        this.movimientoDao = movimientoDao;
        this.movimientoMapper = movimientoMapper;
    }

    @Override
    public List<Movimiento> buscarPorCuenta(Long cuentaId) {
        return movimientoDao.buscarPorCuenta(cuentaId).stream().map(movimientoMapper::aModelo).toList();
    }
}
