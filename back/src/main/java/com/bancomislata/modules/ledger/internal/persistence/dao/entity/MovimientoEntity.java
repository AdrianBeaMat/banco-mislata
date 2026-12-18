package com.bancomislata.modules.ledger.internal.persistence.dao.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Entidad JPA de la tabla {@code movimiento} de la base de datos. El esquema lo
 * versiona Flyway y Hibernate solo lo valida (ADR-03); las referencias a la
 * cuenta y a la tarjeta se guardan como {@code cuenta_id} y {@code tarjeta_id}
 * de tipo {@code Long} plano, sin relaciones entre agregados (ADR-05). Esta
 * clase representa la fila, no lleva lógica de negocio y no sale de la capa
 * persistence.
 */
@Entity
@Table(name = "movimiento")
public class MovimientoEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long cuentaId;

    private LocalDateTime fecha;

    private String concepto;

    private BigDecimal importe;

    private BigDecimal saldoResultante;

    private String tipo;

    private Long tarjetaId;

    private String comercio;

    private String referencia;

    private String destinatario;

    private String ibanDestino;

    /**
     * Constructor vacío que exige JPA.
     */
    public MovimientoEntity() {
    }

    /**
     * Constructor completo con todos los campos de la fila.
     *
     * @param id identificador del movimiento
     * @param cuentaId identificador de la cuenta a la que pertenece el movimiento
     * @param fecha fecha y hora del movimiento
     * @param concepto concepto del movimiento
     * @param importe importe del movimiento
     * @param saldoResultante saldo que queda en la cuenta tras el movimiento
     * @param tipo tipo de movimiento (ingreso o gasto)
     * @param tarjetaId identificador de la tarjeta que lo originó, si lo hay
     * @param comercio comercio de la compra, si el movimiento viene de tarjeta
     * @param referencia referencia del movimiento, si la hay
     * @param destinatario destinatario del movimiento, si es una transferencia
     * @param ibanDestino IBAN destino del movimiento, si es una transferencia
     */
    public MovimientoEntity(
            Long id, Long cuentaId, LocalDateTime fecha, String concepto, BigDecimal importe,
            BigDecimal saldoResultante, String tipo, Long tarjetaId, String comercio, String referencia,
            String destinatario, String ibanDestino) {
        this.id = id;
        this.cuentaId = cuentaId;
        this.fecha = fecha;
        this.concepto = concepto;
        this.importe = importe;
        this.saldoResultante = saldoResultante;
        this.tipo = tipo;
        this.tarjetaId = tarjetaId;
        this.comercio = comercio;
        this.referencia = referencia;
        this.destinatario = destinatario;
        this.ibanDestino = ibanDestino;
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

    public LocalDateTime getFecha() {
        return fecha;
    }

    public void setFecha(LocalDateTime fecha) {
        this.fecha = fecha;
    }

    public String getConcepto() {
        return concepto;
    }

    public void setConcepto(String concepto) {
        this.concepto = concepto;
    }

    public BigDecimal getImporte() {
        return importe;
    }

    public void setImporte(BigDecimal importe) {
        this.importe = importe;
    }

    public BigDecimal getSaldoResultante() {
        return saldoResultante;
    }

    public void setSaldoResultante(BigDecimal saldoResultante) {
        this.saldoResultante = saldoResultante;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    public Long getTarjetaId() {
        return tarjetaId;
    }

    public void setTarjetaId(Long tarjetaId) {
        this.tarjetaId = tarjetaId;
    }

    public String getComercio() {
        return comercio;
    }

    public void setComercio(String comercio) {
        this.comercio = comercio;
    }

    public String getReferencia() {
        return referencia;
    }

    public void setReferencia(String referencia) {
        this.referencia = referencia;
    }

    public String getDestinatario() {
        return destinatario;
    }

    public void setDestinatario(String destinatario) {
        this.destinatario = destinatario;
    }

    public String getIbanDestino() {
        return ibanDestino;
    }

    public void setIbanDestino(String ibanDestino) {
        this.ibanDestino = ibanDestino;
    }
}
