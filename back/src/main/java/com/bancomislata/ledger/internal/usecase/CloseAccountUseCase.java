package com.bancomislata.ledger.internal.usecase;

import java.util.UUID;

import org.springframework.stereotype.Component;

import com.bancomislata.ledger.dto.AccountDto;
import com.bancomislata.ledger.internal.application.LedgerMapper;
import com.bancomislata.ledger.internal.domain.AccountService;

@Component
public class CloseAccountUseCase {

    private final AccountService accountService;

    public CloseAccountUseCase(AccountService accountService) {
        this.accountService = accountService;
    }

    public AccountDto ejecutar(UUID id) {
        return LedgerMapper.aDto(accountService.close(id));
    }
}
