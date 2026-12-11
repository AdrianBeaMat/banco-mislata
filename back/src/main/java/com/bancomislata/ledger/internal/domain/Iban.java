package com.bancomislata.ledger.internal.domain;

import java.math.BigInteger;
import java.util.Locale;

/** Número de cuenta español, sin espacios y en mayúsculas. */
public record Iban(String value) {

    private static final BigInteger NINETY_SEVEN = BigInteger.valueOf(97);

    public Iban {
        value = value.replaceAll("\\s", "").toUpperCase(Locale.ROOT);
        if (!value.matches("ES[0-9]{22}")) {
            throw new DatosNoValidosException("El número de cuenta debe ser un IBAN español: ES y 22 cifras.");
        }
        if (!value.substring(2, 4).equals(checkDigits(value.substring(4)))) {
            throw new DatosNoValidosException("Los dígitos de control del número de cuenta no son correctos.");
        }
    }

    /** Norma ISO 7064: 98 menos el resto de dividir entre 97, con ES escrito como 1428 y 00 como control. */
    private static String checkDigits(String accountNumber) {
        int remainder = new BigInteger(accountNumber + "142800").mod(NINETY_SEVEN).intValue();
        return "%02d".formatted(98 - remainder);
    }
}
