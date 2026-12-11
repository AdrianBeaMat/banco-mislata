package com.bancomislata.ledger.internal.usecase;

import org.springframework.stereotype.Component;

import com.bancomislata.ledger.dto.AccountDto;
import com.bancomislata.ledger.dto.CreateAccountDto;
import com.bancomislata.ledger.internal.application.LedgerMapper;
import com.bancomislata.ledger.internal.domain.AccountService;

@Component
public class CreateAccountUseCase {

    private final AccountService accountService;

    public CreateAccountUseCase(AccountService accountService) {
        this.accountService = accountService;
    }

    public AccountDto ejecutar(CreateAccountDto datos) {
        return LedgerMapper.aDto(accountService.create(datos.iban(), datos.initialBalance()));
    }
}
