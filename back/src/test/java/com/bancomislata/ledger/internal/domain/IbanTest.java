package com.bancomislata.ledger.internal.domain;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

class IbanTest {

    @Test
    void quitaLosEspaciosYPoneMayusculas() {
        assertThat(new Iban(" es91 2100 0418 4502 0005 1332 ").value()).isEqualTo("ES9121000418450200051332");
    }

    @ParameterizedTest
    @ValueSource(strings = {"", "ES91", "FR9121000418450200051332", "ES912100041845020005133",
            "ES91210004184502000513322", "ES91-2100-0418-4502-0005-1332", "ES912100041845020005133A"})
    void rechazaLoQueNoEsEsY22Cifras(String iban) {
        assertThatThrownBy(() -> new Iban(iban))
                .isInstanceOf(DatosNoValidosException.class)
                .hasMessageContaining("22 cifras");
    }

    @ParameterizedTest
    @ValueSource(strings = {"ES9021000418450200051332", "ES9121000418450200051333"})
    void rechazaLosDigitosDeControlIncorrectos(String iban) {
        assertThatThrownBy(() -> new Iban(iban))
                .isInstanceOf(DatosNoValidosException.class)
                .hasMessageContaining("dígitos de control");
    }
}
