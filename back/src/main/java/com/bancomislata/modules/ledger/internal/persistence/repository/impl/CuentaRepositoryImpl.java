package com.bancomislata.modules.ledger.internal.persistence.repository.impl;

import com.bancomislata.modules.ledger.internal.domain.model.Cuenta;
import com.bancomislata.modules.ledger.internal.domain.repository.CuentaRepository;
import com.bancomislata.modules.ledger.internal.persistence.dao.CuentaDao;
import com.bancomislata.modules.ledger.internal.persistence.repository.mapper.CuentaMapper;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Repository;

/**
 * Implementación de {@link CuentaRepository} sobre base de datos: delega la
 * lectura en {@link CuentaDao} (la implementación JPA consulta MariaDB) y
 * convierte la entidad devuelta al modelo de dominio con {@link CuentaMapper},
 * que es el único sitio de la capa donde se hace esa conversión.
 */
@Repository
public class CuentaRepositoryImpl implements CuentaRepository {

    private final CuentaDao cuentaDao;
    private final CuentaMapper cuentaMapper;

    /**
     * Crea el repositorio con el DAO y el mapper que sirve Spring.
     *
     * @param cuentaDao DAO de acceso a la tabla {@code cuenta}
     * @param cuentaMapper conversor entre entidad JPA y modelo de dominio
     */
    public CuentaRepositoryImpl(CuentaDao cuentaDao, CuentaMapper cuentaMapper) {
        this.cuentaDao = cuentaDao;
        this.cuentaMapper = cuentaMapper;
    }

    @Override
    public Optional<Cuenta> buscarPorId(Long id) {
        return cuentaDao.buscarPorId(id).map(cuentaMapper::aModelo);
    }

    @Override
    public List<Cuenta> buscarPorCliente(Long clienteId) {
        return cuentaDao.buscarPorCliente(clienteId).stream().map(cuentaMapper::aModelo).toList();
    }
}
