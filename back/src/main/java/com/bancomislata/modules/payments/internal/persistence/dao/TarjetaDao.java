package com.bancomislata.modules.payments.internal.persistence.dao;

import com.bancomislata.modules.payments.internal.persistence.dao.entity.TarjetaEntity;
import java.util.List;

/**
 * DAO de tarjetas: interfaz de acceso a la tabla {@code tarjeta} de la base de
 * datos. Las implementaciones viven en {@code dao/impl/jpa} (la elegida para el
 * proyecto, JPA/Hibernate) y en {@code dao/impl/jdbc} (vacía por ahora). Solo
 * declara lo que el dominio necesita hoy: buscar las tarjetas de una cuenta.
 */
public interface TarjetaDao {

    /**
     * Busca las tarjetas asociadas a una cuenta.
     *
     * @param cuentaId identificador de la cuenta
     * @return las tarjetas de esa cuenta, vacía si no tiene ninguna
     */
    List<TarjetaEntity> buscarPorCuenta(Long cuentaId);
}
