package com.bancomislata.ledger.internal.application;

import java.util.Optional;
import java.util.UUID;

import org.springframework.stereotype.Component;

import com.bancomislata.ledger.LedgerModule;
import com.bancomislata.ledger.dto.AccountDto;
import com.bancomislata.ledger.internal.domain.AccountService;

@Component
class LedgerModuleImpl implements LedgerModule {

    private final AccountService accountService;

    LedgerModuleImpl(AccountService accountService) {
        this.accountService = accountService;
    }

    @Override
    public Optional<AccountDto> findAccount(UUID id) {
        return accountService.find(id).map(LedgerMapper::aDto);
    }
}
