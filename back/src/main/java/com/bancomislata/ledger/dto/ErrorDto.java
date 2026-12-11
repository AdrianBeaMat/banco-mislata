package com.bancomislata.ledger.dto;

import java.util.List;

/** Cuerpo de todas las respuestas de error, con textos para enseñar a la persona usuaria. */
public record ErrorDto(List<String> mensajes) {
}
