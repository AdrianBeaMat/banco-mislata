package com.bancomislata.ledger.internal.usecase;

import java.util.UUID;

import org.springframework.stereotype.Component;

import com.bancomislata.ledger.dto.MovementDto;
import com.bancomislata.ledger.internal.application.LedgerMapper;
import com.bancomislata.ledger.internal.domain.AccountService;

@Component
public class GetMovementUseCase {

    private final AccountService accountService;

    public GetMovementUseCase(AccountService accountService) {
        this.accountService = accountService;
    }

    public MovementDto ejecutar(UUID id) {
        return LedgerMapper.aDto(accountService.getMovement(id));
    }
}
