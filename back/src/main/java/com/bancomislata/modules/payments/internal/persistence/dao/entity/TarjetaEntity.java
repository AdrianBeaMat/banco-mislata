package com.bancomislata.modules.payments.internal.persistence.dao.entity;

import com.bancomislata.modules.payments.internal.domain.model.EstadoTarjeta;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.math.BigDecimal;

/**
 * Entidad JPA de la tabla {@code tarjeta} de la base de datos. El esquema lo
 * versiona Flyway y Hibernate solo lo valida (ADR-03); la referencia a la
 * cuenta se guarda como {@code cuenta_id} de tipo {@code Long} plano, sin
 * relaciones entre módulos (ADR-05). Esta clase representa la fila, no lleva
 * lógica de negocio y no sale de la capa persistence.
 */
@Entity
@Table(name = "tarjeta")
public class TarjetaEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long cuentaId;

    private String numero;

    @Enumerated(EnumType.STRING)
    private EstadoTarjeta estado;

    private BigDecimal limiteDiario;

    /**
     * Constructor vacío que exige JPA.
     */
    public TarjetaEntity() {
    }

    /**
     * Constructor completo con todos los campos de la fila.
     *
     * @param id identificador de la tarjeta
     * @param cuentaId identificador de la cuenta a la que pertenece la tarjeta
     * @param numero número de la tarjeta
     * @param estado estado de la tarjeta
     * @param limiteDiario límite diario de la tarjeta
     */
    public TarjetaEntity(Long id, Long cuentaId, String numero, EstadoTarjeta estado, BigDecimal limiteDiario) {
        this.id = id;
        this.cuentaId = cuentaId;
        this.numero = numero;
        this.estado = estado;
        this.limiteDiario = limiteDiario;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getCuentaId() {
        return cuentaId;
    }

    public void setCuentaId(Long cuentaId) {
        this.cuentaId = cuentaId;
    }

    public String getNumero() {
        return numero;
    }

    public void setNumero(String numero) {
        this.numero = numero;
    }

    public EstadoTarjeta getEstado() {
        return estado;
    }

    public void setEstado(EstadoTarjeta estado) {
        this.estado = estado;
    }

    public BigDecimal getLimiteDiario() {
        return limiteDiario;
    }

    public void setLimiteDiario(BigDecimal limiteDiario) {
        this.limiteDiario = limiteDiario;
    }
}
