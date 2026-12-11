package com.bancomislata.ledger.internal.domain;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

/** Cada operación es atómica. */
public interface AccountRepository {

    /** Todas las cuentas, también las cerradas. */
    List<Account> list();

    Optional<Account> find(UUID id);

    Optional<Movement> findMovement(UUID movementId);

    /** Lanza {@link DuplicateIbanException} si otra cuenta, aunque esté cerrada, ya tiene ese IBAN. */
    void create(Account account);

    /**
     * Devuelve la cuenta cambiada, o vacío si no existe.
     * Lanza {@link AccountClosedException} si está cerrada y {@link DuplicateIbanException} si otra cuenta,
     * aunque esté cerrada, ya tiene ese IBAN.
     */
    Optional<Account> updateIban(UUID id, Iban iban);

    /** Devuelve la cuenta cerrada, o vacío si no existe. Si ya estaba cerrada, no cambia nada. */
    Optional<Account> close(UUID id);
}
