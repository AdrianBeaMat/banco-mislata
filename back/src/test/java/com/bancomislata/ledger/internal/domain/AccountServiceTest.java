package com.bancomislata.ledger.internal.domain;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class AccountServiceTest {

    private static final String IBAN = "ES9121000418450200051332";
    private static final UUID ID = UUID.randomUUID();
    private static final Account ACCOUNT =
            new Account(ID, new Iban(IBAN), false, AccountService.EXAMPLE_CLIENT_ID, List.of());

    @Mock
    private AccountRepository accountRepository;

    @InjectMocks
    private AccountService accountService;

    @Test
    void crearConSaldoGuardaLaCuentaAbiertaConElMovimientoSaldoInicial() {
        Account account = accountService.create(IBAN, new BigDecimal("100.5"));

        verify(accountRepository).create(account);
        assertThat(account.closed()).isFalse();
        assertThat(account.clientId()).isEqualTo(AccountService.EXAMPLE_CLIENT_ID);
        assertThat(account.balance()).isEqualTo(new BigDecimal("100.50"));
        assertThat(account.movements()).singleElement().satisfies(movement -> {
            assertThat(movement.accountId()).isEqualTo(account.id());
            assertThat(movement.concept()).isEqualTo("Saldo inicial");
            assertThat(movement.amount()).isEqualTo(new BigDecimal("100.50"));
            assertThat(movement.balance()).isEqualTo(new BigDecimal("100.50"));
        });
    }

    @ParameterizedTest
    @ValueSource(strings = {"0", "0.00", "0e999999999"})
    void crearConSaldoCeroEmpiezaSinMovimientos(String initialBalance) {
        Account account = accountService.create(IBAN, new BigDecimal(initialBalance));

        assertThat(account.movements()).isEmpty();
        assertThat(account.balance()).isEqualTo(new BigDecimal("0.00"));
    }

    @ParameterizedTest
    @ValueSource(strings = {"-0.01", "10.001", "1000000000000", "1e999999999"})
    void crearRechazaUnSaldoInicialNoValido(String initialBalance) {
        assertThatThrownBy(() -> accountService.create(IBAN, new BigDecimal(initialBalance)))
                .isInstanceOf(DatosNoValidosException.class);
        verifyNoInteractions(accountRepository);
    }

    @Test
    void crearRechazaUnIbanNoValido() {
        assertThatThrownBy(() -> accountService.create("ES00", BigDecimal.TEN))
                .isInstanceOf(DatosNoValidosException.class);
        verifyNoInteractions(accountRepository);
    }

    @Test
    void crearRechazaUnIbanRepetido() {
        doThrow(new DuplicateIbanException()).when(accountRepository).create(any());

        assertThatThrownBy(() -> accountService.create(IBAN, BigDecimal.TEN))
                .isInstanceOf(DuplicateIbanException.class);
    }

    @Test
    void cambiarElIbanLoGuardaNormalizado() {
        when(accountRepository.updateIban(ID, new Iban(IBAN))).thenReturn(Optional.of(ACCOUNT));

        assertThat(accountService.updateIban(ID, "es91 2100 0418 4502 0005 1332")).isEqualTo(ACCOUNT);
    }

    @Test
    void cerrarDevuelveLaCuentaCerrada() {
        when(accountRepository.close(ID)).thenReturn(Optional.of(ACCOUNT.close()));

        assertThat(accountService.close(ID)).isEqualTo(ACCOUNT.close());
    }

    @Test
    void losMovimientosVanDelMasRecienteAlMasAntiguo() {
        Account account = ACCOUNT
                .withMovement(Instant.parse("2026-01-01T00:00:00Z"), "Primero", new BigDecimal("10"))
                .withMovement(Instant.parse("2026-01-02T00:00:00Z"), "Segundo", new BigDecimal("-4"));
        when(accountRepository.find(ID)).thenReturn(Optional.of(account));

        List<Movement> movements = accountService.listMovements(ID);

        assertThat(movements).extracting(Movement::concept).containsExactly("Segundo", "Primero");
        assertThat(movements.getFirst().balance()).isEqualTo(account.balance()).isEqualTo(new BigDecimal("6.00"));
    }

    @Test
    void avisaCuandoLaCuentaOElMovimientoNoExisten() {
        when(accountRepository.find(ID)).thenReturn(Optional.empty());
        when(accountRepository.updateIban(ID, new Iban(IBAN))).thenReturn(Optional.empty());
        when(accountRepository.close(ID)).thenReturn(Optional.empty());
        when(accountRepository.findMovement(ID)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> accountService.get(ID)).isInstanceOf(NoEncontradoException.class);
        assertThatThrownBy(() -> accountService.listMovements(ID)).isInstanceOf(NoEncontradoException.class);
        assertThatThrownBy(() -> accountService.updateIban(ID, IBAN)).isInstanceOf(NoEncontradoException.class);
        assertThatThrownBy(() -> accountService.close(ID)).isInstanceOf(NoEncontradoException.class);
        assertThatThrownBy(() -> accountService.getMovement(ID)).isInstanceOf(NoEncontradoException.class);
    }
}
