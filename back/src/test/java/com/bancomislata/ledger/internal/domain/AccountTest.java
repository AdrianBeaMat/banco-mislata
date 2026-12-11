package com.bancomislata.ledger.internal.domain;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

import org.junit.jupiter.api.Test;

class AccountTest {

    private static final Iban IBAN = new Iban("ES9121000418450200051332");
    private static final Iban OTHER_IBAN = new Iban("ES4299990001490000000004");
    private static final UUID CLIENT_ID = UUID.randomUUID();
    private static final Instant DATE = Instant.parse("2026-01-01T00:00:00Z");

    private final Account account = Account.open(CLIENT_ID, IBAN, BigDecimal.TEN, DATE);

    @Test
    void cerrarConservaTodoLoDemas() {
        assertThat(account.closed()).isFalse();

        assertThat(account.close())
                .isEqualTo(new Account(account.id(), IBAN, true, CLIENT_ID, account.movements()));
        assertThat(account.close().balance()).isEqualTo(new BigDecimal("10.00"));
    }

    @Test
    void cerrarDosVecesNoCambiaNada() {
        assertThat(account.close().close()).isEqualTo(account.close());
    }

    @Test
    void unaCuentaCerradaNoAdmiteCambios() {
        Account closed = account.close();

        assertThatThrownBy(() -> closed.withIban(OTHER_IBAN)).isInstanceOf(AccountClosedException.class);
        assertThatThrownBy(() -> closed.withMovement(DATE, "Ingreso", BigDecimal.ONE))
                .isInstanceOf(AccountClosedException.class);
    }

    @Test
    void cadaMovimientoLlevaSoloLosDatosQueLeCorresponden() {
        UUID cardId = UUID.randomUUID();
        UUID terminalId = UUID.randomUUID();
        UUID transferId = UUID.randomUUID();

        Account changed = account
                .withCardMovement(DATE, "Compra", new BigDecimal("-4"), "Librería", "OP-1", cardId, terminalId)
                .withTransferMovement(DATE, "Regalo", new BigDecimal("2.5"), transferId);

        assertThat(changed.movements()).usingRecursiveFieldByFieldElementComparatorIgnoringFields("id")
                .containsExactly(
                        new Movement(null, DATE, "Saldo inicial", new BigDecimal("10.00"), new BigDecimal("10.00"),
                                null, null, account.id(), null, null, null),
                        new Movement(null, DATE, "Compra", new BigDecimal("-4.00"), new BigDecimal("6.00"),
                                "Librería", "OP-1", account.id(), cardId, terminalId, null),
                        new Movement(null, DATE, "Regalo", new BigDecimal("2.50"), new BigDecimal("8.50"),
                                null, null, account.id(), null, null, transferId));
        assertThat(changed.balance()).isEqualTo(new BigDecimal("8.50"));
    }
}
