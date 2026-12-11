package com.bancomislata.ledger.internal.domain;

/** No existe la cuenta o el movimiento que se pide. */
public class NoEncontradoException extends RuntimeException {

    public NoEncontradoException(String mensaje) {
        super(mensaje);
    }
}
