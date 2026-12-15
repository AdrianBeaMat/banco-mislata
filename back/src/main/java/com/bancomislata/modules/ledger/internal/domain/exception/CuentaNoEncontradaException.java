package com.bancomislata.modules.ledger.internal.domain.exception;

/**
 * La cuenta que se pide no existe.
 */
public class CuentaNoEncontradaException extends RuntimeException {

    public CuentaNoEncontradaException(Long id) {
        super("La cuenta " + id + " no existe");
    }
}
