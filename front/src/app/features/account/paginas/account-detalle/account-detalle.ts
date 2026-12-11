import { CurrencyPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

import { AccountApi } from '../../../../api/account/account-api';
import { MovementApi } from '../../../../api/movement/movement-api';
import { Movement } from '../../../../api/movement/movement.model';
import { Boton } from '../../../../shared/ui/componentes/boton/boton';
import { CampoLectura } from '../../../../shared/ui/componentes/campo-lectura/campo-lectura';
import { Recurso } from '../../../../shared/ui/componentes/recurso/recurso';
import { Tarjeta } from '../../../../shared/ui/componentes/tarjeta/tarjeta';
import { Titulo } from '../../../../shared/ui/componentes/titulo/titulo';
import { Pagina } from '../../../../shared/ui/layout/pagina/pagina';
import { MovementTabla } from '../../../movement/componentes/movement-tabla/movement-tabla';
import { DialogoMovementFichaService } from '../../../movement/dialogos/dialogo-movement-ficha/dialogo-movement-ficha-service';
import { IbanPipe } from '../../componentes/iban/iban-pipe';

// Los datos de una cuenta y sus movimientos.
@Component({
  imports: [
    Boton,
    CampoLectura,
    CurrencyPipe,
    IbanPipe,
    MatIcon,
    MovementTabla,
    Pagina,
    Recurso,
    RouterLink,
    Tarjeta,
    Titulo,
  ],
  templateUrl: './account-detalle.html',
})
export class AccountDetalle {
  private readonly dialogoMovementFichaService = inject(DialogoMovementFichaService);

  /** El :id de la ruta. */
  readonly id = input.required<string>();

  protected readonly recursoAccount = inject(AccountApi).getAccount(this.id);
  protected readonly recursoMovements = inject(MovementApi).getMovements(this.id);

  protected abrir(movement: Movement): void {
    this.dialogoMovementFichaService.open({ titulo: 'Movimiento' }, movement);
  }
}
