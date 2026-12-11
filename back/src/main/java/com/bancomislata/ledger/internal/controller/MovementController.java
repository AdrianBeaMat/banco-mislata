package com.bancomislata.ledger.internal.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.bancomislata.ledger.dto.MovementDto;
import com.bancomislata.ledger.internal.usecase.GetMovementUseCase;
import com.bancomislata.ledger.internal.usecase.ListMovementsUseCase;

@RestController
@RequestMapping("/api/Movement")
class MovementController {

    private final ListMovementsUseCase listMovements;
    private final GetMovementUseCase getMovement;

    MovementController(ListMovementsUseCase listMovements, GetMovementUseCase getMovement) {
        this.listMovements = listMovements;
        this.getMovement = getMovement;
    }

    @GetMapping
    List<MovementDto> list(@RequestParam UUID accountId) {
        return listMovements.ejecutar(accountId);
    }

    @GetMapping("/{id}")
    MovementDto get(@PathVariable UUID id) {
        return getMovement.ejecutar(id);
    }
}
