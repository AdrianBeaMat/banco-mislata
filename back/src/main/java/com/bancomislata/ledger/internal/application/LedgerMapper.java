package com.bancomislata.ledger.internal.application;

import com.bancomislata.ledger.dto.AccountDto;
import com.bancomislata.ledger.dto.MovementDto;
import com.bancomislata.ledger.internal.domain.Account;
import com.bancomislata.ledger.internal.domain.Movement;

/** Pasa los modelos, que no salen del módulo, a sus DTO. Lo usan los dos flujos de entrada. */
public final class LedgerMapper {

    private LedgerMapper() {
    }

    public static AccountDto aDto(Account account) {
        return new AccountDto(account.id(), account.iban().value(), account.balance(), account.closed(),
                account.clientId());
    }

    public static MovementDto aDto(Movement movement) {
        return new MovementDto(movement.id(), movement.date(), movement.concept(), movement.amount(),
                movement.balance(), movement.merchant(), movement.reference(), movement.accountId(),
                movement.cardId(), movement.terminalId(), movement.transferId());
    }
}
