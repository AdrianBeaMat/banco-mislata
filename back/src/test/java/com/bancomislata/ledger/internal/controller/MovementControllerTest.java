package com.bancomislata.ledger.internal.controller;

import static org.hamcrest.Matchers.contains;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.json.JsonCompareMode;
import org.springframework.test.web.servlet.MockMvc;

import com.bancomislata.ledger.dto.MovementDto;
import com.bancomislata.ledger.internal.domain.NoEncontradoException;
import com.bancomislata.ledger.internal.usecase.GetMovementUseCase;
import com.bancomislata.ledger.internal.usecase.ListMovementsUseCase;

@WebMvcTest(MovementController.class)
class MovementControllerTest {

    private static final UUID ID = UUID.randomUUID();
    private static final UUID ACCOUNT_ID = UUID.randomUUID();
    private static final UUID CARD_ID = UUID.randomUUID();
    private static final UUID TERMINAL_ID = UUID.randomUUID();
    private static final UUID TRANSFER_ID = UUID.randomUUID();
    private static final Instant DATE = Instant.parse("2026-01-02T03:04:05Z");
    private static final MovementDto MOVEMENT = new MovementDto(ID, DATE, "Alquiler",
            new BigDecimal("-600.25"), new BigDecimal("99.75"), null, null, ACCOUNT_ID, null, null, null);

    @Autowired
    private MockMvc mvc;

    @MockitoBean
    private ListMovementsUseCase listMovements;
    @MockitoBean
    private GetMovementUseCase getMovement;

    @Test
    void listar() throws Exception {
        when(listMovements.ejecutar(ACCOUNT_ID)).thenReturn(List.of(MOVEMENT));

        mvc.perform(get("/api/Movement").param("accountId", ACCOUNT_ID.toString()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(ID.toString()));
    }

    @Test
    void listarLosDeUnaCuentaQueNoExisteDa404() throws Exception {
        when(listMovements.ejecutar(ACCOUNT_ID)).thenThrow(new NoEncontradoException("No existe la cuenta."));

        mvc.perform(get("/api/Movement").param("accountId", ACCOUNT_ID.toString()))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.mensajes", contains("No existe la cuenta.")));
    }

    @Test
    void listarSinCuentaOConUnaMalFormadaDa400() throws Exception {
        mvc.perform(get("/api/Movement"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.mensajes", contains("Falta el dato «accountId».")));
        mvc.perform(get("/api/Movement").param("accountId", "abc"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.mensajes", contains("El valor de «accountId» no es válido.")));
    }

    /** Los campos que no corresponden no se omiten: van a null. */
    @Test
    void obtener() throws Exception {
        when(getMovement.ejecutar(ID)).thenReturn(MOVEMENT);

        mvc.perform(get("/api/Movement/{id}", ID))
                .andExpect(status().isOk())
                .andExpect(content().json("""
                        {"id": "%s", "date": "2026-01-02T03:04:05Z", "concept": "Alquiler",
                         "amount": -600.25, "balance": 99.75, "merchant": null, "reference": null,
                         "accountId": "%s", "cardId": null, "terminalId": null, "transferId": null}
                        """.formatted(ID, ACCOUNT_ID), JsonCompareMode.STRICT));
    }

    @Test
    void obtenerUnoConTodosLosCampos() throws Exception {
        when(getMovement.ejecutar(ID)).thenReturn(new MovementDto(ID, DATE, "Compra", new BigDecimal("-5.25"),
                new BigDecimal("94.50"), "Tienda", "OP-1", ACCOUNT_ID, CARD_ID, TERMINAL_ID, TRANSFER_ID));

        mvc.perform(get("/api/Movement/{id}", ID))
                .andExpect(status().isOk())
                .andExpect(content().json("""
                        {"id": "%s", "date": "2026-01-02T03:04:05Z", "concept": "Compra",
                         "amount": -5.25, "balance": 94.50, "merchant": "Tienda", "reference": "OP-1",
                         "accountId": "%s", "cardId": "%s", "terminalId": "%s", "transferId": "%s"}
                        """.formatted(ID, ACCOUNT_ID, CARD_ID, TERMINAL_ID, TRANSFER_ID), JsonCompareMode.STRICT));
    }

    @Test
    void obtenerUnoQueNoExisteDa404() throws Exception {
        when(getMovement.ejecutar(ID)).thenThrow(new NoEncontradoException("No existe el movimiento."));

        mvc.perform(get("/api/Movement/{id}", ID))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.mensajes", contains("No existe el movimiento.")));
    }
}
