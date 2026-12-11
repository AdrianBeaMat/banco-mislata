package com.bancomislata.ledger.internal.controller;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.support.DefaultMessageSourceResolvable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import com.bancomislata.ledger.dto.ErrorDto;
import com.bancomislata.ledger.internal.domain.AccountClosedException;
import com.bancomislata.ledger.internal.domain.DatosNoValidosException;
import com.bancomislata.ledger.internal.domain.DuplicateIbanException;
import com.bancomislata.ledger.internal.domain.NoEncontradoException;

/** Convierte cualquier error en un {@link ErrorDto}. */
@RestControllerAdvice
class ManejadorErrores extends ResponseEntityExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(ManejadorErrores.class);

    @ExceptionHandler
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    ErrorDto datosNoValidos(DatosNoValidosException ex) {
        return new ErrorDto(List.of(ex.getMessage()));
    }

    @ExceptionHandler
    @ResponseStatus(HttpStatus.NOT_FOUND)
    ErrorDto noEncontrado(NoEncontradoException ex) {
        return new ErrorDto(List.of(ex.getMessage()));
    }

    @ExceptionHandler({DuplicateIbanException.class, AccountClosedException.class})
    @ResponseStatus(HttpStatus.CONFLICT)
    ErrorDto conflicto(RuntimeException ex) {
        return new ErrorDto(List.of(ex.getMessage()));
    }

    @ExceptionHandler
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    ErrorDto inesperado(Exception ex) {
        log.error("Error inesperado", ex);
        return new ErrorDto(List.of("Ha ocurrido un error inesperado. Inténtalo más tarde."));
    }

    /** Por aquí pasan todos los errores del propio Spring MVC, que ya trae decidido el código de estado. */
    @Override
    protected ResponseEntity<Object> handleExceptionInternal(Exception ex, Object body, HttpHeaders headers,
            HttpStatusCode status, WebRequest request) {
        return super.handleExceptionInternal(ex, new ErrorDto(mensajes(ex, status)), headers, status, request);
    }

    private static List<String> mensajes(Exception ex, HttpStatusCode status) {
        return switch (ex) {
            case MethodArgumentNotValidException e -> e.getAllErrors().stream()
                    .map(DefaultMessageSourceResolvable::getDefaultMessage)
                    .sorted()
                    .toList();
            case HttpMessageNotReadableException e -> List.of("Los datos enviados no tienen el formato correcto.");
            case MethodArgumentTypeMismatchException e -> List.of("El valor de «" + e.getName() + "» no es válido.");
            case MissingServletRequestParameterException e -> List.of("Falta el dato «" + e.getParameterName() + "».");
            default -> List.of(status.value() == 404
                    ? "No existe lo que se pide."
                    : "No se ha podido atender la petición.");
        };
    }
}
