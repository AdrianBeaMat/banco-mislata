package com.bancomislata.ledger.internal.usecase;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.bancomislata.ledger.dto.AccountDto;
import com.bancomislata.ledger.dto.CreateAccountDto;
import com.bancomislata.ledger.dto.MovementDto;
import com.bancomislata.ledger.dto.UpdateAccountDto;
import com.bancomislata.ledger.internal.domain.Account;
import com.bancomislata.ledger.internal.domain.AccountService;
import com.bancomislata.ledger.internal.domain.Iban;
import com.bancomislata.ledger.internal.domain.Movement;

/** Todos los casos de uso del módulo: llaman al servicio y devuelven DTO, nunca modelos. */
@ExtendWith(MockitoExtension.class)
class CasosDeUsoTest {

    private static final String IBAN = "ES9121000418450200051332";
    private static final BigDecimal BALANCE = new BigDecimal("25.00");
    private static final Instant DATE = Instant.parse("2026-01-01T00:00:00Z");

    private final Account account = Account.open(AccountService.EXAMPLE_CLIENT_ID, new Iban(IBAN), BALANCE, DATE);
    private final UUID id = account.id();
    private final AccountDto accountDto = new AccountDto(id, IBAN, BALANCE, false, AccountService.EXAMPLE_CLIENT_ID);
    private final Movement movement = account.movements().getFirst();
    private final MovementDto movementDto =
            new MovementDto(movement.id(), DATE, "Saldo inicial", BALANCE, BALANCE,
                    null, null, id, null, null, null);

    @Mock
    private AccountService accountService;

    @Test
    void listAccounts() {
        when(accountService.list()).thenReturn(List.of(account));

        assertThat(new ListAccountsUseCase(accountService).ejecutar()).containsExactly(accountDto);
    }

    @Test
    void getAccount() {
        when(accountService.get(id)).thenReturn(account);

        assertThat(new GetAccountUseCase(accountService).ejecutar(id)).isEqualTo(accountDto);
    }

    @Test
    void createAccount() {
        when(accountService.create(IBAN, BALANCE)).thenReturn(account);

        assertThat(new CreateAccountUseCase(accountService).ejecutar(new CreateAccountDto(IBAN, BALANCE)))
                .isEqualTo(accountDto);
    }

    @Test
    void updateAccount() {
        when(accountService.updateIban(id, IBAN)).thenReturn(account);

        assertThat(new UpdateAccountUseCase(accountService).ejecutar(id, new UpdateAccountDto(IBAN)))
                .isEqualTo(accountDto);
    }

    @Test
    void closeAccount() {
        when(accountService.close(id)).thenReturn(account.close());

        assertThat(new CloseAccountUseCase(accountService).ejecutar(id))
                .isEqualTo(new AccountDto(id, IBAN, BALANCE, true, AccountService.EXAMPLE_CLIENT_ID));
    }

    @Test
    void listMovements() {
        when(accountService.listMovements(id)).thenReturn(List.of(movement));

        assertThat(new ListMovementsUseCase(accountService).ejecutar(id)).containsExactly(movementDto);
    }

    @Test
    void getMovement() {
        when(accountService.getMovement(movement.id())).thenReturn(movement);

        assertThat(new GetMovementUseCase(accountService).ejecutar(movement.id())).isEqualTo(movementDto);
    }
}
