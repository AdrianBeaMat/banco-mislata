package com.bancomislata;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.contains;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.json.JsonCompareMode;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;

/** La aplicación entera, con todas las capas y los datos de ejemplo. */
@SpringBootTest
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class ApplicationTest {

    private static final String EXAMPLE_IBAN = "ES8099990001450000000001";

    @Autowired
    private MockMvc mvc;

    @Test
    void arrancaConTresCuentasDeEjemploYSusMovimientos() throws Exception {
        String accounts = mvc.perform(get("/api/Account"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(3)))
                .andExpect(jsonPath("$[0].iban").value(EXAMPLE_IBAN))
                .andExpect(jsonPath("$[0].balance").value(2648.13))
                .andExpect(jsonPath("$[1].balance").value(467.5))
                .andExpect(jsonPath("$[2].balance").value(0.0))
                .andExpect(jsonPath("$[*].closed", contains(false, false, true)))
                .andReturn().getResponse().getContentAsString();

        // El importe lleva siempre dos decimales, cosa que jsonPath no distingue
        assertThat(accounts).contains("467.50");
        assertThat(JsonPath.<List<String>>read(accounts, "$[*].clientId")).hasSize(3).doesNotContainNull()
                .containsOnly(JsonPath.<String>read(accounts, "$[0].clientId"));

        mvc.perform(get("/api/Movement").param("accountId", JsonPath.<String>read(accounts, "$[0].id")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(6)))
                .andExpect(jsonPath("$[0].date").value("2026-10-05T09:10:00Z"))
                .andExpect(jsonPath("$[0].balance").value(2648.13))
                .andExpect(jsonPath("$[1].merchant").value("Supermercado La Huerta"))
                .andExpect(jsonPath("$[1].reference").isNotEmpty())
                .andExpect(jsonPath("$[1].cardId").isNotEmpty())
                .andExpect(jsonPath("$[1].terminalId").isNotEmpty())
                .andExpect(jsonPath("$[4].transferId").isNotEmpty())
                .andExpect(jsonPath("$[5].concept").value("Saldo inicial"));
        mvc.perform(get("/api/Movement").param("accountId", JsonPath.<String>read(accounts, "$[2].id")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)));
    }

    @Test
    void creaCambiaYCierraUnaCuenta() throws Exception {
        String created = mvc.perform(post("/api/Account").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"iban\": \"es42 9999 0001 4900 0000 0004\", \"initialBalance\": 50}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.iban").value("ES4299990001490000000004"))
                .andExpect(jsonPath("$.closed").value(false))
                .andReturn().getResponse().getContentAsString();
        String id = JsonPath.read(created, "$.id");
        assertThat(created).contains("50.00");

        String movements = mvc.perform(get("/api/Movement").param("accountId", id))
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].accountId").value(id))
                .andReturn().getResponse().getContentAsString();
        String movementId = JsonPath.read(movements, "$[0].id");
        mvc.perform(get("/api/Movement/{id}", movementId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.concept").value("Saldo inicial"));

        updateIban(id, EXAMPLE_IBAN)
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.mensajes[0]").value("Ya existe una cuenta con ese número."));
        String updated = updateIban(id, "ES9121000418450200051332")
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.iban").value("ES9121000418450200051332"))
                .andReturn().getResponse().getContentAsString();

        // Cerrar dos veces responde lo mismo y solo cambia closed
        String closed = updated.replace("\"closed\":false", "\"closed\":true");
        for (int i = 0; i < 2; i++) {
            mvc.perform(put("/api/Account/{id}/close", id))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.closed").value(true))
                    .andExpect(content().json(closed, JsonCompareMode.STRICT));
        }

        // La cuenta cerrada se sigue consultando, con sus movimientos, pero no se edita ni libera su IBAN
        mvc.perform(get("/api/Account")).andExpect(jsonPath("$", hasSize(4)));
        mvc.perform(get("/api/Account/{id}", id))
                .andExpect(status().isOk())
                .andExpect(content().json(closed, JsonCompareMode.STRICT));
        mvc.perform(get("/api/Movement/{id}", movementId)).andExpect(status().isOk());
        updateIban(id, "ES4299990001490000000004")
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.mensajes[0]").value("La cuenta está cerrada y no se puede cambiar."));
        mvc.perform(post("/api/Account").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"iban\": \"ES9121000418450200051332\", \"initialBalance\": 0}"))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.mensajes[0]").value("Ya existe una cuenta con ese número."));
    }

    private ResultActions updateIban(String id, String iban) throws Exception {
        return mvc.perform(put("/api/Account/{id}", id).contentType(MediaType.APPLICATION_JSON)
                .content("{\"iban\": \"" + iban + "\"}"));
    }
}
