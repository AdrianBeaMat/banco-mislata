package com.bancomislata.ledger.internal.domain;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.stereotype.Service;

@Service
public class AccountService {

    /** Mientras no haya login, todas las cuentas son de esta persona cliente de ejemplo. */
    public static final UUID EXAMPLE_CLIENT_ID = UUID.fromString("c11e0000-0000-4000-8000-000000000001");

    private final AccountRepository accountRepository;

    public AccountService(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    public List<Account> list() {
        return accountRepository.list();
    }

    public Optional<Account> find(UUID id) {
        return accountRepository.find(id);
    }

    public Account get(UUID id) {
        return find(id).orElseThrow(AccountService::accountNotFound);
    }

    public Account create(String iban, BigDecimal initialBalance) {
        Account account = Account.open(EXAMPLE_CLIENT_ID, new Iban(iban), initialBalance, Instant.now());
        accountRepository.create(account);
        return account;
    }

    public Account updateIban(UUID id, String iban) {
        return accountRepository.updateIban(id, new Iban(iban)).orElseThrow(AccountService::accountNotFound);
    }

    public Account close(UUID id) {
        return accountRepository.close(id).orElseThrow(AccountService::accountNotFound);
    }

    /** Del más reciente al más antiguo. */
    public List<Movement> listMovements(UUID accountId) {
        return get(accountId).movements().reversed();
    }

    public Movement getMovement(UUID movementId) {
        return accountRepository.findMovement(movementId)
                .orElseThrow(() -> new NoEncontradoException("No existe el movimiento."));
    }

    private static NoEncontradoException accountNotFound() {
        return new NoEncontradoException("No existe la cuenta.");
    }
}
