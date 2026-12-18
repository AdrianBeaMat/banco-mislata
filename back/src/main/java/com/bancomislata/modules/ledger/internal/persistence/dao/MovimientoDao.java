package com.bancomislata.modules.ledger.internal.persistence.dao;

import com.bancomislata.modules.ledger.internal.persistence.dao.entity.MovimientoEntity;
import java.util.List;

/**
 * DAO de movimientos: interfaz de acceso a la tabla {@code movimiento} de la
 * base de datos. Las implementaciones viven en {@code dao/impl/jpa} (la
 * elegida para el proyecto, JPA/Hibernate) y en {@code dao/impl/jdbc} (vacía
 * por ahora). Solo declara lo que el dominio necesita hoy: buscar los
 * movimientos de una cuenta.
 */
public interface MovimientoDao {

    /**
     * Busca los movimientos asociados a una cuenta, del más antiguo al más
     * reciente.
     *
     * @param cuentaId identificador de la cuenta
     * @return los movimientos de esa cuenta, vacía si no tiene ninguno
     */
    List<MovimientoEntity> buscarPorCuenta(Long cuentaId);
}
