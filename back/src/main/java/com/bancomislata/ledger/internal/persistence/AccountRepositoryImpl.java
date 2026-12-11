package com.bancomislata.ledger.internal.persistence;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import org.springframework.stereotype.Repository;

import com.bancomislata.ledger.internal.domain.Account;
import com.bancomislata.ledger.internal.domain.AccountRepository;
import com.bancomislata.ledger.internal.domain.DuplicateIbanException;
import com.bancomislata.ledger.internal.domain.Iban;
import com.bancomislata.ledger.internal.domain.Movement;

/**
 * Guarda las cuentas en memoria, en el orden en que se crean.
 * Los métodos son synchronized para que comprobar y guardar sea un solo paso: ni se repite un IBAN
 * ni se vuelve a abrir una cuenta que se cierra mientras otra petición la edita.
 */
@Repository
public class AccountRepositoryImpl implements AccountRepository {

    private final Map<UUID, Account> accounts = new LinkedHashMap<>();

    @Override
    public synchronized List<Account> list() {
        return List.copyOf(accounts.values());
    }

    @Override
    public synchronized Optional<Account> find(UUID id) {
        return Optional.ofNullable(accounts.get(id));
    }

    @Override
    public synchronized Optional<Movement> findMovement(UUID movementId) {
        return accounts.values().stream()
                .flatMap(account -> account.movements().stream())
                .filter(movement -> movement.id().equals(movementId))
                .findFirst();
    }

    @Override
    public synchronized void create(Account account) {
        checkIbanIsFree(account);
        accounts.put(account.id(), account);
    }

    @Override
    public synchronized Optional<Account> updateIban(UUID id, Iban iban) {
        Optional<Account> updated = find(id).map(account -> account.withIban(iban));
        updated.ifPresent(account -> {
            checkIbanIsFree(account);
            accounts.put(id, account);
        });
        return updated;
    }

    @Override
    public synchronized Optional<Account> close(UUID id) {
        Optional<Account> closed = find(id).map(Account::close);
        closed.ifPresent(account -> accounts.put(id, account));
        return closed;
    }

    private void checkIbanIsFree(Account account) {
        boolean duplicate = accounts.values().stream()
                .anyMatch(other -> other.iban().equals(account.iban()) && !other.id().equals(account.id()));
        if (duplicate) {
            throw new DuplicateIbanException();
        }
    }
}
