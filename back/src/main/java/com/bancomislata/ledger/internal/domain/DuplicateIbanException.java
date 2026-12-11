package com.bancomislata.ledger.internal.domain;

/** Ya hay otra cuenta con ese IBAN, abierta o cerrada. */
public class DuplicateIbanException extends RuntimeException {

    public DuplicateIbanException() {
        super("Ya existe una cuenta con ese número.");
    }
}
