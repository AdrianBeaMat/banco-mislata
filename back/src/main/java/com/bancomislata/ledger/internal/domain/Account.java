package com.bancomislata.ledger.internal.domain;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/**
 * Una cuenta con sus movimientos, del más antiguo al más reciente.
 * No se modifica: cada cambio devuelve otra cuenta, así se puede leer mientras otra petición escribe.
 * Una cuenta cerrada ya no admite cambios.
 */
public record Account(UUID id, Iban iban, boolean closed, UUID clientId, List<Movement> movements) {

    private static final BigDecimal MAX_INITIAL_BALANCE = new BigDecimal("999999999999.99");

    public Account {
        movements = List.copyOf(movements);
    }

    public static Account open(UUID clientId, Iban iban, BigDecimal initialBalance, Instant date) {
        checkInitialBalance(initialBalance);
        Account account = new Account(UUID.randomUUID(), iban, false, clientId, List.of());
        if (initialBalance.signum() == 0) {
            return account;
        }
        return account.withMovement(date, "Saldo inicial", initialBalance);
    }

    /** El saldo no se guarda: es siempre la suma de los movimientos. */
    public BigDecimal balance() {
        return movements.stream()
                .map(Movement::amount)
                .reduce(new BigDecimal("0.00"), BigDecimal::add);
    }

    public Account withIban(Iban newIban) {
        checkOpen();
        return new Account(id, newIban, closed, clientId, movements);
    }

    /** Cerrar una cuenta ya cerrada no cambia nada. */
    public Account close() {
        return new Account(id, iban, true, clientId, movements);
    }

    public Account withMovement(Instant date, String concept, BigDecimal amount) {
        return withMovement(date, concept, amount, null, null, null, null, null);
    }

    public Account withCardMovement(Instant date, String concept, BigDecimal amount,
            String merchant, String reference, UUID cardId, UUID terminalId) {
        return withMovement(date, concept, amount, merchant, reference, cardId, terminalId, null);
    }

    public Account withTransferMovement(Instant date, String concept, BigDecimal amount, UUID transferId) {
        return withMovement(date, concept, amount, null, null, null, null, transferId);
    }

    private Account withMovement(Instant date, String concept, BigDecimal amount,
            String merchant, String reference, UUID cardId, UUID terminalId, UUID transferId) {
        checkOpen();
        BigDecimal scaledAmount = amount.setScale(2);
        List<Movement> newMovements = new ArrayList<>(movements);
        newMovements.add(new Movement(UUID.randomUUID(), date, concept, scaledAmount, balance().add(scaledAmount),
                merchant, reference, id, cardId, terminalId, transferId));
        return new Account(id, iban, closed, clientId, newMovements);
    }

    private void checkOpen() {
        if (closed) {
            throw new AccountClosedException();
        }
    }

    private static void checkInitialBalance(BigDecimal initialBalance) {
        if (initialBalance.signum() < 0) {
            throw new DatosNoValidosException("El saldo inicial no puede ser negativo.");
        }
        // Sin un máximo, un número como 1e999999999 agotaría la memoria al ponerle los decimales
        if (initialBalance.compareTo(MAX_INITIAL_BALANCE) > 0) {
            throw new DatosNoValidosException("El saldo inicial es demasiado grande.");
        }
        if (initialBalance.stripTrailingZeros().scale() > 2) {
            throw new DatosNoValidosException("El saldo inicial solo puede tener dos decimales.");
        }
    }
}
