package com.bancomislata.ledger.internal.controller;

import static org.hamcrest.Matchers.contains;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.json.JsonCompareMode;
import org.springframework.test.web.servlet.MockMvc;

import com.bancomislata.ledger.dto.AccountDto;
import com.bancomislata.ledger.dto.CreateAccountDto;
import com.bancomislata.ledger.dto.UpdateAccountDto;
import com.bancomislata.ledger.internal.domain.AccountClosedException;
import com.bancomislata.ledger.internal.domain.DatosNoValidosException;
import com.bancomislata.ledger.internal.domain.DuplicateIbanException;
import com.bancomislata.ledger.internal.domain.NoEncontradoException;
import com.bancomislata.ledger.internal.usecase.CloseAccountUseCase;
import com.bancomislata.ledger.internal.usecase.CreateAccountUseCase;
import com.bancomislata.ledger.internal.usecase.GetAccountUseCase;
import com.bancomislata.ledger.internal.usecase.ListAccountsUseCase;
import com.bancomislata.ledger.internal.usecase.UpdateAccountUseCase;

@WebMvcTest(AccountController.class)
class AccountControllerTest {

    private static final UUID ID = UUID.randomUUID();
    private static final String IBAN = "ES9121000418450200051332";
    private static final UUID CLIENT_ID = UUID.randomUUID();
    private static final AccountDto ACCOUNT = new AccountDto(ID, IBAN, new BigDecimal("12.34"), false, CLIENT_ID);
    private static final AccountDto CLOSED = new AccountDto(ID, IBAN, new BigDecimal("12.34"), true, CLIENT_ID);
    private static final String CREATE = "{\"iban\": \"" + IBAN + "\", \"initialBalance\": 12.34}";
    private static final String UPDATE = "{\"iban\": \"" + IBAN + "\"}";

    @Autowired
    private MockMvc mvc;

    @MockitoBean
    private ListAccountsUseCase listAccounts;
    @MockitoBean
    private GetAccountUseCase getAccount;
    @MockitoBean
    private CreateAccountUseCase createAccount;
    @MockitoBean
    private UpdateAccountUseCase updateAccount;
    @MockitoBean
    private CloseAccountUseCase closeAccount;

    @Test
    void listar() throws Exception {
        when(listAccounts.ejecutar()).thenReturn(List.of(ACCOUNT));

        mvc.perform(get("/api/Account"))
                .andExpect(status().isOk())
                .andExpect(content().json("""
                        [{"id": "%s", "iban": "%s", "balance": 12.34, "closed": false, "clientId": "%s"}]
                        """.formatted(ID, IBAN, CLIENT_ID), JsonCompareMode.STRICT));
    }

    @Test
    void obtener() throws Exception {
        when(getAccount.ejecutar(ID)).thenReturn(ACCOUNT);

        mvc.perform(get("/api/Account/{id}", ID))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.iban").value(IBAN));
    }

    @Test
    void obtenerUnaQueNoExisteDa404() throws Exception {
        when(getAccount.ejecutar(ID)).thenThrow(new NoEncontradoException("No existe la cuenta."));

        mvc.perform(get("/api/Account/{id}", ID))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.mensajes", contains("No existe la cuenta.")));
    }

    @Test
    void unIdMalFormadoDa400() throws Exception {
        mvc.perform(get("/api/Account/abc"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.mensajes", contains("El valor de «id» no es válido.")));
    }

    @Test
    void crear() throws Exception {
        when(createAccount.ejecutar(new CreateAccountDto(IBAN, new BigDecimal("12.34")))).thenReturn(ACCOUNT);

        mvc.perform(post("/api/Account").contentType(MediaType.APPLICATION_JSON).content(CREATE))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(ID.toString()));
    }

    @Test
    void crearSinDatosDa400ConTodosLosMensajes() throws Exception {
        mvc.perform(post("/api/Account").contentType(MediaType.APPLICATION_JSON).content("{}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.mensajes", contains(
                        "El número de cuenta es obligatorio.", "El saldo inicial es obligatorio.")));
        verifyNoInteractions(createAccount);
    }

    @ParameterizedTest
    @ValueSource(strings = {"", "{", "{\"iban\": \"x\", \"initialBalance\": \"mucho\"}"})
    void crearConUnJsonMalFormadoDa400(String json) throws Exception {
        mvc.perform(post("/api/Account").contentType(MediaType.APPLICATION_JSON).content(json))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.mensajes", contains("Los datos enviados no tienen el formato correcto.")));
    }

    @Test
    void crearIncumpliendoUnaReglaDeNegocioDa400() throws Exception {
        when(createAccount.ejecutar(any())).thenThrow(new DatosNoValidosException("No vale."));

        mvc.perform(post("/api/Account").contentType(MediaType.APPLICATION_JSON).content(CREATE))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.mensajes", contains("No vale.")));
    }

    @Test
    void crearConUnIbanRepetidoDa409() throws Exception {
        when(createAccount.ejecutar(any())).thenThrow(new DuplicateIbanException());

        mvc.perform(post("/api/Account").contentType(MediaType.APPLICATION_JSON).content(CREATE))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.mensajes", contains("Ya existe una cuenta con ese número.")));
    }

    @Test
    void cambiar() throws Exception {
        when(updateAccount.ejecutar(ID, new UpdateAccountDto(IBAN))).thenReturn(ACCOUNT);

        mvc.perform(put("/api/Account/{id}", ID).contentType(MediaType.APPLICATION_JSON).content(UPDATE))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.iban").value(IBAN));
    }

    @Test
    void cambiarDa400Da404YDa409SiEstaRepetidoOCerrada() throws Exception {
        mvc.perform(put("/api/Account/{id}", ID).contentType(MediaType.APPLICATION_JSON).content("{\"iban\": \" \"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.mensajes", contains("El número de cuenta es obligatorio.")));

        when(updateAccount.ejecutar(eq(ID), any()))
                .thenThrow(new NoEncontradoException("No existe la cuenta."))
                .thenThrow(new DuplicateIbanException())
                .thenThrow(new AccountClosedException());
        mvc.perform(put("/api/Account/{id}", ID).contentType(MediaType.APPLICATION_JSON).content(UPDATE))
                .andExpect(status().isNotFound());
        mvc.perform(put("/api/Account/{id}", ID).contentType(MediaType.APPLICATION_JSON).content(UPDATE))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.mensajes", contains("Ya existe una cuenta con ese número.")));
        mvc.perform(put("/api/Account/{id}", ID).contentType(MediaType.APPLICATION_JSON).content(UPDATE))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.mensajes", contains("La cuenta está cerrada y no se puede cambiar.")));
    }

    @Test
    void cerrar() throws Exception {
        when(closeAccount.ejecutar(ID)).thenReturn(CLOSED);

        mvc.perform(put("/api/Account/{id}/close", ID))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(ID.toString()))
                .andExpect(jsonPath("$.closed").value(true));
    }

    @Test
    void cerrarUnaQueNoExisteDa404() throws Exception {
        when(closeAccount.ejecutar(ID)).thenThrow(new NoEncontradoException("No existe la cuenta."));

        mvc.perform(put("/api/Account/{id}/close", ID))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.mensajes", contains("No existe la cuenta.")));
    }

    @Test
    void unaCuentaNoSePuedeBorrar() throws Exception {
        mvc.perform(delete("/api/Account/{id}", ID)).andExpect(status().isMethodNotAllowed());
    }

    @Test
    void losDemasErroresTambienLlevanMensajes() throws Exception {
        when(listAccounts.ejecutar()).thenThrow(new IllegalStateException("detalle interno"));

        mvc.perform(get("/api/Account"))
                .andExpect(status().isInternalServerError())
                .andExpect(jsonPath("$.mensajes", contains("Ha ocurrido un error inesperado. Inténtalo más tarde.")));
        mvc.perform(patch("/api/Account"))
                .andExpect(status().isMethodNotAllowed())
                .andExpect(jsonPath("$.mensajes", contains("No se ha podido atender la petición.")));
        mvc.perform(get("/api/NoExiste"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.mensajes", contains("No existe lo que se pide.")));
    }
}
