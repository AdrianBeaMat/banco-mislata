package com.bancomislata.modules.payments.internal.persistence.repository.impl;

import com.bancomislata.modules.payments.internal.domain.model.Tarjeta;
import com.bancomislata.modules.payments.internal.domain.repository.TarjetaRepository;
import com.bancomislata.modules.payments.internal.persistence.dao.TarjetaDao;
import com.bancomislata.modules.payments.internal.persistence.repository.mapper.TarjetaMapper;
import java.util.List;
import org.springframework.stereotype.Repository;

/**
 * Implementación de {@link TarjetaRepository} sobre base de datos: delega la
 * lectura en {@link TarjetaDao} (la implementación JPA consulta MariaDB) y
 * convierte las entidades devueltas al modelo de dominio con
 * {@link TarjetaMapper}, que es el único sitio de la capa donde se hace esa
 * conversión.
 */
@Repository
public class TarjetaRepositoryImpl implements TarjetaRepository {

    private final TarjetaDao tarjetaDao;
    private final TarjetaMapper tarjetaMapper;

    /**
     * Crea el repositorio con el DAO y el mapper que sirve Spring.
     *
     * @param tarjetaDao DAO de acceso a la tabla {@code tarjeta}
     * @param tarjetaMapper conversor entre entidad JPA y modelo de dominio
     */
    public TarjetaRepositoryImpl(TarjetaDao tarjetaDao, TarjetaMapper tarjetaMapper) {
        this.tarjetaDao = tarjetaDao;
        this.tarjetaMapper = tarjetaMapper;
    }

    @Override
    public List<Tarjeta> buscarPorCuenta(Long cuentaId) {
        return tarjetaDao.buscarPorCuenta(cuentaId).stream().map(tarjetaMapper::aModelo).toList();
    }
}
