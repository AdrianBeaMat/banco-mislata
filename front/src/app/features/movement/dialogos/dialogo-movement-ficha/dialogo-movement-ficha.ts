import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

import { Movement } from '../../../../api/movement/movement.model';
import { CampoLectura } from '../../../../shared/ui/componentes/campo-lectura/campo-lectura';
import { Dialogo } from '../../../../shared/ui/componentes/dialogo/dialogo';

export interface DatosDialogoMovementFicha {
  titulo: string;
  movement: Movement;
}

// Todos los datos de un movimiento. Se abre con DialogoMovementFichaService.open().
@Component({
  imports: [CampoLectura, CurrencyPipe, DatePipe, Dialogo],
  templateUrl: './dialogo-movement-ficha.html',
})
export class DialogoMovementFicha {
  readonly data = inject<DatosDialogoMovementFicha>(MAT_DIALOG_DATA);

  protected readonly movement = this.data.movement;
  protected readonly esIngreso = this.movement.amount > 0;
}
