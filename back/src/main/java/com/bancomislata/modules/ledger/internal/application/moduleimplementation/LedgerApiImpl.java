package com.bancomislata.modules.ledger.internal.application.moduleimplementation;

import com.bancomislata.modules.ledger.external.LedgerApi;
import org.springframework.stereotype.Component;

/**
 * Implementación de la interfaz de módulo LedgerApi. Sin operaciones de momento:
 * cada operación nueva delegará en un caso de uso de application.
 */
@Component
public class LedgerApiImpl implements LedgerApi {
}
