package com.bancomislata.ledger.internal.domain;

/** Los datos no cumplen una regla de negocio. */
public class DatosNoValidosException extends RuntimeException {

    public DatosNoValidosException(String mensaje) {
        super(mensaje);
    }
}
