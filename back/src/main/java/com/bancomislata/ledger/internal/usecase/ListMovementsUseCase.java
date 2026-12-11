package com.bancomislata.ledger.internal.usecase;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Component;

import com.bancomislata.ledger.dto.MovementDto;
import com.bancomislata.ledger.internal.application.LedgerMapper;
import com.bancomislata.ledger.internal.domain.AccountService;

@Component
public class ListMovementsUseCase {

    private final AccountService accountService;

    public ListMovementsUseCase(AccountService accountService) {
        this.accountService = accountService;
    }

    public List<MovementDto> ejecutar(UUID accountId) {
        return accountService.listMovements(accountId).stream().map(LedgerMapper::aDto).toList();
    }
}
