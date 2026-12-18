package com.bancomislata.modules.ledger.internal.persistence.dao.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.math.BigDecimal;

/**
 * Entidad JPA de la tabla {@code cuenta} de la base de datos. El esquema lo
 * versiona Flyway y Hibernate solo lo valida (ADR-03); la referencia al cliente
 * se guarda como {@code cliente_id} de tipo {@code Long} plano, sin relaciones
 * entre agregados (ADR-05). Esta clase representa la fila, no lleva lógica de
 * negocio y no sale de la capa persistence.
 */
@Entity
@Table(name = "cuenta")
public class CuentaEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String iban;

    private String alias;

    private Long clienteId;

    private BigDecimal saldo;

    private BigDecimal disponible;

    private boolean cerrada;

    /**
     * Constructor vacío que exige JPA.
     */
    public CuentaEntity() {
    }

    /**
     * Constructor completo con todos los campos de la fila.
     *
     * @param id identificador de la cuenta
     * @param iban IBAN de la cuenta
     * @param alias alias de la cuenta
     * @param clienteId identificador del cliente al que pertenece la cuenta
     * @param saldo saldo de la cuenta
     * @param disponible disponible de la cuenta
     * @param cerrada si la cuenta está cerrada
     */
    public CuentaEntity(
            Long id, String iban, String alias, Long clienteId, BigDecimal saldo, BigDecimal disponible,
            boolean cerrada) {
        this.id = id;
        this.iban = iban;
        this.alias = alias;
        this.clienteId = clienteId;
        this.saldo = saldo;
        this.disponible = disponible;
        this.cerrada = cerrada;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getIban() {
        return iban;
    }

    public void setIban(String iban) {
        this.iban = iban;
    }

    public String getAlias() {
        return alias;
    }

    public void setAlias(String alias) {
        this.alias = alias;
    }

    public Long getClienteId() {
        return clienteId;
    }

    public void setClienteId(Long clienteId) {
        this.clienteId = clienteId;
    }

    public BigDecimal getSaldo() {
        return saldo;
    }

    public void setSaldo(BigDecimal saldo) {
        this.saldo = saldo;
    }

    public BigDecimal getDisponible() {
        return disponible;
    }

    public void setDisponible(BigDecimal disponible) {
        this.disponible = disponible;
    }

    public boolean isCerrada() {
        return cerrada;
    }

    public void setCerrada(boolean cerrada) {
        this.cerrada = cerrada;
    }
}
