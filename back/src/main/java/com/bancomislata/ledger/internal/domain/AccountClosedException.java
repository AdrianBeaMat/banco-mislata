package com.bancomislata.ledger.internal.domain;

/** Se ha intentado cambiar una cuenta cerrada. */
public class AccountClosedException extends RuntimeException {

    public AccountClosedException() {
        super("La cuenta está cerrada y no se puede cambiar.");
    }
}
