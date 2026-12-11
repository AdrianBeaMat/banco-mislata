package com.bancomislata.ledger.internal.usecase;

import java.util.UUID;

import org.springframework.stereotype.Component;

import com.bancomislata.ledger.dto.AccountDto;
import com.bancomislata.ledger.dto.UpdateAccountDto;
import com.bancomislata.ledger.internal.application.LedgerMapper;
import com.bancomislata.ledger.internal.domain.AccountService;

@Component
public class UpdateAccountUseCase {

    private final AccountService accountService;

    public UpdateAccountUseCase(AccountService accountService) {
        this.accountService = accountService;
    }

    public AccountDto ejecutar(UUID id, UpdateAccountDto datos) {
        return LedgerMapper.aDto(accountService.updateIban(id, datos.iban()));
    }
}
