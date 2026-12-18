package com.bancomislata.modules.ledger.internal.persistence.dao;

import com.bancomislata.modules.ledger.internal.persistence.dao.entity.CuentaEntity;
import java.util.List;
import java.util.Optional;

/**
 * DAO de cuentas: interfaz de acceso a la tabla {@code cuenta} de la base de
 * datos. Las implementaciones viven en {@code dao/impl/jpa} (la elegida para el
 * proyecto, JPA/Hibernate) y en {@code dao/impl/jdbc} (vacía por ahora). Solo
 * declara lo que el dominio necesita hoy: buscar por identificador y listar
 * las cuentas de un cliente.
 */
public interface CuentaDao {

    /**
     * Busca la cuenta por su identificador.
     *
     * @param id identificador de la cuenta
     * @return la cuenta encontrada, u {@link Optional#empty()} si no existe
     */
    Optional<CuentaEntity> buscarPorId(Long id);

    /**
     * Lista las cuentas de un cliente, ordenadas por identificador ascendente.
     *
     * @param clienteId identificador del cliente
     * @return sus cuentas, vacía si el cliente no tiene ninguna
     */
    List<CuentaEntity> buscarPorCliente(Long clienteId);
}
