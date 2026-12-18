package com.bancomislata.modules.payments.internal.persistence.repository.mapper;

import com.bancomislata.modules.payments.internal.domain.model.Tarjeta;
import com.bancomislata.modules.payments.internal.persistence.dao.entity.TarjetaEntity;
import org.springframework.stereotype.Component;

/**
 * Mapper de la capa persistence: convierte entre {@link TarjetaEntity} (la fila
 * de la tabla {@code tarjeta}) y {@link Tarjeta} (el modelo del dominio), campo
 * a campo y sin lógica de negocio. Es el único sitio de la capa donde se hace
 * esa conversión.
 */
@Component
public class TarjetaMapper {

    /**
     * Construye el modelo de dominio a partir de la entidad leída de la base.
     *
     * @param entidad entidad JPA de la tarjeta
     * @return el modelo de dominio con los mismos valores, campo a campo
     */
    public Tarjeta aModelo(TarjetaEntity entidad) {
        return new Tarjeta(
                entidad.getId(), entidad.getCuentaId(), entidad.getNumero(), entidad.getEstado(),
                entidad.getLimiteDiario());
    }

    /**
     * Construye la entidad a partir del modelo de dominio, con el constructor
     * completo de la entidad.
     *
     * @param modelo modelo de dominio de la tarjeta
     * @return la entidad JPA con los mismos valores, campo a campo
     */
    public TarjetaEntity aEntidad(Tarjeta modelo) {
        return new TarjetaEntity(
                modelo.id(), modelo.cuentaId(), modelo.numero(), modelo.estado(), modelo.limiteDiario());
    }
}
