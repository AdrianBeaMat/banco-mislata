package com.bancomislata.modules.ledger.internal.persistence.repository.mapper;

import com.bancomislata.modules.ledger.internal.domain.model.Cuenta;
import com.bancomislata.modules.ledger.internal.persistence.dao.entity.CuentaEntity;
import org.springframework.stereotype.Component;

/**
 * Mapper de la capa persistence: convierte entre {@link CuentaEntity} (la fila
 * de la tabla {@code cuenta}) y {@link Cuenta} (el modelo del dominio), campo a
 * campo y sin lógica de negocio. Es el único sitio de la capa donde se hace
 * esa conversión.
 */
@Component
public class CuentaMapper {

    /**
     * Construye el modelo de dominio a partir de la entidad leída de la base.
     *
     * @param entidad entidad JPA de la cuenta
     * @return el modelo de dominio con los mismos valores, campo a campo
     */
    public Cuenta aModelo(CuentaEntity entidad) {
        return new Cuenta(
                entidad.getId(), entidad.getIban(), entidad.getAlias(), entidad.getClienteId(), entidad.getSaldo(),
                entidad.getDisponible(), entidad.isCerrada());
    }

    /**
     * Construye la entidad a partir del modelo de dominio, con el constructor
     * completo de la entidad.
     *
     * @param modelo modelo de dominio de la cuenta
     * @return la entidad JPA con los mismos valores, campo a campo
     */
    public CuentaEntity aEntidad(Cuenta modelo) {
        return new CuentaEntity(
                modelo.id(), modelo.iban(), modelo.alias(), modelo.clienteId(), modelo.saldo(), modelo.disponible(),
                modelo.cerrada());
    }
}
