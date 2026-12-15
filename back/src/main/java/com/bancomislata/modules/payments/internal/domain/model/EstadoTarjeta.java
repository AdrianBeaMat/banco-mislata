package com.bancomislata.modules.payments.internal.domain.model;

/**
 * Estados de una tarjeta. Ni la bloqueada ni la cancelada admiten pagos nuevos.
 */
public enum EstadoTarjeta {
    ACTIVA,
    BLOQUEADA,
    CANCELADA
}
