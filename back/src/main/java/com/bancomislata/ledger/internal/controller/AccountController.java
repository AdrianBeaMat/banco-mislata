package com.bancomislata.ledger.internal.controller;

import java.util.List;
import java.util.UUID;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.bancomislata.ledger.dto.AccountDto;
import com.bancomislata.ledger.dto.CreateAccountDto;
import com.bancomislata.ledger.dto.UpdateAccountDto;
import com.bancomislata.ledger.internal.usecase.CloseAccountUseCase;
import com.bancomislata.ledger.internal.usecase.CreateAccountUseCase;
import com.bancomislata.ledger.internal.usecase.GetAccountUseCase;
import com.bancomislata.ledger.internal.usecase.ListAccountsUseCase;
import com.bancomislata.ledger.internal.usecase.UpdateAccountUseCase;

@RestController
@RequestMapping("/api/Account")
class AccountController {

    private final ListAccountsUseCase listAccounts;
    private final GetAccountUseCase getAccount;
    private final CreateAccountUseCase createAccount;
    private final UpdateAccountUseCase updateAccount;
    private final CloseAccountUseCase closeAccount;

    AccountController(ListAccountsUseCase listAccounts, GetAccountUseCase getAccount,
            CreateAccountUseCase createAccount, UpdateAccountUseCase updateAccount, CloseAccountUseCase closeAccount) {
        this.listAccounts = listAccounts;
        this.getAccount = getAccount;
        this.createAccount = createAccount;
        this.updateAccount = updateAccount;
        this.closeAccount = closeAccount;
    }

    @GetMapping
    List<AccountDto> list() {
        return listAccounts.ejecutar();
    }

    @GetMapping("/{id}")
    AccountDto get(@PathVariable UUID id) {
        return getAccount.ejecutar(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    AccountDto create(@Valid @RequestBody CreateAccountDto datos) {
        return createAccount.ejecutar(datos);
    }

    @PutMapping("/{id}")
    AccountDto update(@PathVariable UUID id, @Valid @RequestBody UpdateAccountDto datos) {
        return updateAccount.ejecutar(id, datos);
    }

    @PutMapping("/{id}/close")
    AccountDto close(@PathVariable UUID id) {
        return closeAccount.ejecutar(id);
    }
}
