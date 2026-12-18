package com.bancomislata.modules.ledger.internal.persistence.repository.mapper;

import com.bancomislata.modules.ledger.internal.domain.model.Movimiento;
import com.bancomislata.modules.ledger.internal.persistence.dao.entity.MovimientoEntity;
import org.springframework.stereotype.Component;

/**
 * Mapper de la capa persistence: convierte entre {@link MovimientoEntity} (la
 * fila de la tabla {@code movimiento}) y {@link Movimiento} (el modelo del
 * dominio), campo a campo y sin lógica de negocio. Es el único sitio de la
 * capa donde se hace esa conversión.
 */
@Component
public class MovimientoMapper {

    /**
     * Construye el modelo de dominio a partir de la entidad leída de la base.
     *
     * @param entidad entidad JPA del movimiento
     * @return el modelo de dominio con los mismos valores, campo a campo
     */
    public Movimiento aModelo(MovimientoEntity entidad) {
        return new Movimiento(
                entidad.getId(), entidad.getCuentaId(), entidad.getFecha(), entidad.getConcepto(),
                entidad.getImporte(), entidad.getSaldoResultante(), entidad.getTipo(), entidad.getTarjetaId(),
                entidad.getComercio(), entidad.getReferencia(), entidad.getDestinatario(), entidad.getIbanDestino());
    }

    /**
     * Construye la entidad a partir del modelo de dominio, con el constructor
     * completo de la entidad.
     *
     * @param modelo modelo de dominio del movimiento
     * @return la entidad JPA con los mismos valores, campo a campo
     */
    public MovimientoEntity aEntidad(Movimiento modelo) {
        return new MovimientoEntity(
                modelo.id(), modelo.cuentaId(), modelo.fecha(), modelo.concepto(), modelo.importe(),
                modelo.saldoResultante(), modelo.tipo(), modelo.tarjetaId(), modelo.comercio(), modelo.referencia(),
                modelo.destinatario(), modelo.ibanDestino());
    }
}
