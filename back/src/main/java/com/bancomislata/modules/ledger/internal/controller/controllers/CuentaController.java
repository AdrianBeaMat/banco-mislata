package com.bancomislata.modules.ledger.internal.controller.controllers;

import com.bancomislata.modules.ledger.internal.application.usecase.dto.request.ObtenerDetalleCuentaRequest;
import com.bancomislata.modules.ledger.internal.application.usecase.dto.response.ObtenerDetalleCuentaResponse;
import com.bancomislata.modules.ledger.internal.application.usecase.interfaz.UseCase;
import com.bancomislata.modules.ledger.internal.controller.dto.response.CuentaDetalleResponse;
import com.bancomislata.modules.ledger.internal.controller.mappers.CuentaMapper;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

/**
 * Entrada HTTP de las cuentas del módulo ledger. Delega en los casos de uso de
 * application a través de la interfaz UseCase.
 */
@RestController
public class CuentaController {

    private final UseCase<ObtenerDetalleCuentaRequest, ObtenerDetalleCuentaResponse> obtenerDetalleCuentaUseCase;
    private final CuentaMapper cuentaMapper;

    public CuentaController(
            @Qualifier("obtenerDetalleCuentaUseCase")
            UseCase<ObtenerDetalleCuentaRequest, ObtenerDetalleCuentaResponse> obtenerDetalleCuentaUseCase,
            CuentaMapper cuentaMapper) {
        this.obtenerDetalleCuentaUseCase = obtenerDetalleCuentaUseCase;
        this.cuentaMapper = cuentaMapper;
    }

    @GetMapping("/cuentas/{id}")
    public ResponseEntity<CuentaDetalleResponse> detalle(@PathVariable Long id) {
        ObtenerDetalleCuentaResponse detalle =
                obtenerDetalleCuentaUseCase.execute(new ObtenerDetalleCuentaRequest(id));

        return ResponseEntity.ok(cuentaMapper.aRespuestaHttp(detalle));
    }
}
