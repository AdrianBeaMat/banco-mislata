package com.bancomislata.modules.payments.internal.application.usecase.interfaz;

/**
 * Interfaz global de casos de uso. Todo caso de uso de la capa application
 * la implementa con su DTO de entrada y su DTO de salida.
 */
public interface UseCase<IN, OUT> {

    OUT execute(IN input);
}
