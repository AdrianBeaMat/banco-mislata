package com.bancomislata.ledger;

import java.util.Optional;
import java.util.UUID;

import com.bancomislata.ledger.dto.AccountDto;

/** Lo que otros módulos pueden pedir al de cuentas y movimientos. */
public interface LedgerModule {

    Optional<AccountDto> findAccount(UUID id);
}
