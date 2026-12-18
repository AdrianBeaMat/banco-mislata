package com.bancomislata.modules.ledger.internal.application.usecase.dto.request;

/**
 * Entrada del caso de uso ObtenerListadoCuentas, con los datos que envía el controller.
 */
public record ObtenerListadoCuentasRequest(Long clienteId) {
}
