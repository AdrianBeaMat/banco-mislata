package com.bancomislata.ledger.internal.persistence;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

import com.bancomislata.ledger.internal.domain.Account;
import com.bancomislata.ledger.internal.domain.AccountRepository;
import com.bancomislata.ledger.internal.domain.AccountService;
import com.bancomislata.ledger.internal.domain.Iban;

/**
 * Tres cuentas, la última cerrada, para tener algo que ver al arrancar. El banco 9999 de sus IBAN es inventado,
 * y también los identificadores de tarjeta, terminal y transferencia, que todavía no existen en la aplicación.
 */
@Component
class DatosDeEjemplo implements ApplicationRunner {

    private static final UUID CARD_ID = UUID.fromString("ca4d0000-0000-4000-8000-000000000001");
    private static final UUID SUPERMARKET_TERMINAL_ID = UUID.fromString("7e400000-0000-4000-8000-000000000001");
    private static final UUID BOOKSHOP_TERMINAL_ID = UUID.fromString("7e400000-0000-4000-8000-000000000002");
    /** La transferencia que pasa a la primera cuenta el dinero de la que se cierra. */
    private static final UUID TRANSFER_ID = UUID.fromString("74a00000-0000-4000-8000-000000000001");

    private final AccountRepository accountRepository;

    DatosDeEjemplo(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    @Override
    public void run(ApplicationArguments args) {
        Instant transferDate = Instant.parse("2026-09-20T09:00:00Z");

        accountRepository.create(open("ES8099990001450000000001", "1500.00", "2026-09-01T08:00:00Z")
                .withTransferMovement(transferDate, "Traspaso de ahorros", new BigDecimal("250.00"), TRANSFER_ID)
                .withMovement(Instant.parse("2026-09-30T07:30:00Z"), "Nómina de septiembre", new BigDecimal("1650.40"))
                .withMovement(Instant.parse("2026-10-01T06:00:00Z"), "Alquiler", new BigDecimal("-620.00"))
                .withCardMovement(Instant.parse("2026-10-03T17:45:00Z"), "Compra con tarjeta", new BigDecimal("-84.35"),
                        "Supermercado La Huerta", "OP-000127", CARD_ID, SUPERMARKET_TERMINAL_ID)
                .withMovement(Instant.parse("2026-10-05T09:10:00Z"), "Recibo de la luz", new BigDecimal("-47.92")));

        accountRepository.create(open("ES1099990001410000000002", "300.00", "2026-09-15T10:00:00Z")
                .withMovement(Instant.parse("2026-10-02T11:20:00Z"), "Ingreso en efectivo", new BigDecimal("200.00"))
                .withCardMovement(Instant.parse("2026-10-08T19:05:00Z"), "Compra con tarjeta", new BigDecimal("-32.50"),
                        "Librería El Faro", "OP-000203", CARD_ID, BOOKSHOP_TERMINAL_ID));

        accountRepository.create(open("ES8899990001440000000003", "250.00", "2026-09-05T12:00:00Z")
                .withTransferMovement(transferDate, "Traspaso de ahorros", new BigDecimal("-250.00"), TRANSFER_ID)
                .close());
    }

    private Account open(String iban, String initialBalance, String date) {
        return Account.open(AccountService.EXAMPLE_CLIENT_ID, new Iban(iban), new BigDecimal(initialBalance),
                Instant.parse(date));
    }
}
