package com.bancomislata.ledger.internal.persistence;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.Collections;
import java.util.UUID;
import java.util.concurrent.Callable;
import java.util.concurrent.CyclicBarrier;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

import org.junit.jupiter.api.Test;

import com.bancomislata.ledger.internal.domain.Account;
import com.bancomislata.ledger.internal.domain.AccountClosedException;
import com.bancomislata.ledger.internal.domain.DuplicateIbanException;
import com.bancomislata.ledger.internal.domain.Iban;

class AccountRepositoryImplTest {

    private static final Iban IBAN = new Iban("ES9121000418450200051332");
    private static final Iban OTHER_IBAN = new Iban("ES4299990001490000000004");

    private final AccountRepositoryImpl accountRepository = new AccountRepositoryImpl();

    @Test
    void noAdmiteDosCuentasConElMismoIban() {
        Account other = open(OTHER_IBAN);
        accountRepository.create(open(IBAN));
        accountRepository.create(other);

        assertThatThrownBy(() -> accountRepository.create(open(IBAN))).isInstanceOf(DuplicateIbanException.class);
        assertThatThrownBy(() -> accountRepository.updateIban(other.id(), IBAN))
                .isInstanceOf(DuplicateIbanException.class);
        assertThat(accountRepository.find(other.id())).contains(other);
    }

    @Test
    void cambiarElIbanPorElMismoNoEsUnaRepeticion() {
        Account account = open(IBAN);
        accountRepository.create(account);

        assertThat(accountRepository.updateIban(account.id(), IBAN)).contains(account);
    }

    @Test
    void cambiarElIbanLoGuardaYDejaLibreElAnterior() {
        Account account = open(IBAN);
        accountRepository.create(account);

        assertThat(accountRepository.updateIban(account.id(), OTHER_IBAN)).contains(account.withIban(OTHER_IBAN));

        assertThat(accountRepository.find(account.id())).contains(account.withIban(OTHER_IBAN));
        accountRepository.create(open(IBAN));
        assertThat(accountRepository.list()).hasSize(2);
    }

    @Test
    void cerrarConservaLaCuentaSusMovimientosYSuIban() {
        Account account = open(IBAN);
        Account other = open(OTHER_IBAN);
        accountRepository.create(account);
        accountRepository.create(other);

        assertThat(accountRepository.close(account.id())).contains(account.close());

        assertThat(accountRepository.list()).containsExactly(account.close(), other);
        assertThat(accountRepository.findMovement(account.movements().getFirst().id())).isPresent();
        assertThatThrownBy(() -> accountRepository.create(open(IBAN))).isInstanceOf(DuplicateIbanException.class);
        assertThatThrownBy(() -> accountRepository.updateIban(other.id(), IBAN))
                .isInstanceOf(DuplicateIbanException.class);
    }

    @Test
    void cerrarDosVecesNoCambiaNadaYUnaCerradaNoSeEdita() {
        Account account = open(IBAN);
        accountRepository.create(account);
        accountRepository.close(account.id());

        assertThat(accountRepository.close(account.id())).contains(account.close());
        assertThatThrownBy(() -> accountRepository.updateIban(account.id(), OTHER_IBAN))
                .isInstanceOf(AccountClosedException.class);
        assertThat(accountRepository.find(account.id())).contains(account.close());
    }

    @Test
    void loQueNoExisteDevuelveVacio() {
        UUID id = UUID.randomUUID();

        assertThat(accountRepository.find(id)).isEmpty();
        assertThat(accountRepository.findMovement(id)).isEmpty();
        assertThat(accountRepository.updateIban(id, IBAN)).isEmpty();
        assertThat(accountRepository.close(id)).isEmpty();
        assertThat(accountRepository.list()).isEmpty();
    }

    @Test
    void conPeticionesSimultaneasSoloUnaCreaLaCuenta() throws Exception {
        Callable<Boolean> create = () -> {
            try {
                accountRepository.create(open(IBAN));
                return true;
            } catch (DuplicateIbanException ex) {
                return false;
            }
        };

        int created = 0;
        try (ExecutorService threads = Executors.newFixedThreadPool(16)) {
            for (Future<Boolean> result : threads.invokeAll(Collections.nCopies(200, create))) {
                if (result.get()) {
                    created++;
                }
            }
        }

        assertThat(created).isEqualTo(1);
        assertThat(accountRepository.list()).hasSize(1);
    }

    /** Si editar y cerrar se mezclaran, la edición podría guardar encima la cuenta abierta que leyó antes. */
    @Test
    void editarALaVezQueSeCierraNoVuelveAAbrirLaCuenta() throws Exception {
        Account account = open(IBAN);
        CyclicBarrier start = new CyclicBarrier(2);

        try (ExecutorService threads = Executors.newFixedThreadPool(2)) {
            for (int i = 0; i < 5000; i++) {
                AccountRepositoryImpl repository = new AccountRepositoryImpl();
                repository.create(account);
                Future<?> update = threads.submit(() -> {
                    start.await();
                    try {
                        repository.updateIban(account.id(), OTHER_IBAN);
                    } catch (AccountClosedException ex) {
                        // Se ha cerrado antes: también es correcto
                    }
                    return null;
                });
                Future<Account> close = threads.submit(() -> {
                    start.await();
                    return repository.close(account.id()).orElseThrow();
                });
                update.get();

                Account closed = close.get();
                assertThat(closed.closed()).isTrue();
                assertThat(repository.find(account.id())).contains(closed);
            }
        }
    }

    private static Account open(Iban iban) {
        return Account.open(UUID.randomUUID(), iban, BigDecimal.TEN, Instant.now());
    }
}
