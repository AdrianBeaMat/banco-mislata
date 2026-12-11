package com.bancomislata.ledger.internal.application;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.junit.jupiter.api.Test;

import com.bancomislata.ledger.LedgerModule;
import com.bancomislata.ledger.dto.AccountDto;
import com.bancomislata.ledger.internal.domain.Account;
import com.bancomislata.ledger.internal.domain.AccountService;
import com.bancomislata.ledger.internal.domain.Iban;

class LedgerModuleImplTest {

    private final AccountService accountService = mock(AccountService.class);
    private final LedgerModule ledgerModule = new LedgerModuleImpl(accountService);

    @Test
    void findAccountDevuelveSuDtoOVacioSiNoExiste() {
        UUID id = UUID.randomUUID();
        UUID clientId = UUID.randomUUID();
        String iban = "ES9121000418450200051332";
        when(accountService.find(id))
                .thenReturn(Optional.of(new Account(id, new Iban(iban), true, clientId, List.of())));

        assertThat(ledgerModule.findAccount(id))
                .contains(new AccountDto(id, iban, new BigDecimal("0.00"), true, clientId));
        assertThat(ledgerModule.findAccount(UUID.randomUUID())).isEmpty();
    }
}
