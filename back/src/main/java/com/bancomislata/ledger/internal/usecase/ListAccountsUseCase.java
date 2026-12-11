package com.bancomislata.ledger.internal.usecase;

import java.util.List;

import org.springframework.stereotype.Component;

import com.bancomislata.ledger.dto.AccountDto;
import com.bancomislata.ledger.internal.application.LedgerMapper;
import com.bancomislata.ledger.internal.domain.AccountService;

@Component
public class ListAccountsUseCase {

    private final AccountService accountService;

    public ListAccountsUseCase(AccountService accountService) {
        this.accountService = accountService;
    }

    public List<AccountDto> ejecutar() {
        return accountService.list().stream().map(LedgerMapper::aDto).toList();
    }
}
