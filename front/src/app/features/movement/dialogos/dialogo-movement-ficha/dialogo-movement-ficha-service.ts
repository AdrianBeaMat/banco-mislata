import { inject, Injectable } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';

import { Movement } from '../../../../api/movement/movement.model';
import { ConfiguracionDialogo } from '../../../../shared/ui/componentes/dialogo/dialogo';
import { DatosDialogoMovementFicha, DialogoMovementFicha } from './dialogo-movement-ficha';

@Injectable({ providedIn: 'root' })
export class DialogoMovementFichaService {
  private readonly dialog = inject(MatDialog);

  open(
    configuracion: ConfiguracionDialogo,
    movement: Movement,
  ): MatDialogRef<DialogoMovementFicha> {
    const data: DatosDialogoMovementFicha = { titulo: configuracion.titulo, movement };
    return this.dialog.open(DialogoMovementFicha, {
      data,
      width: configuracion.width ?? '480px',
      maxWidth: configuracion.maxWidth ?? '90vw',
      ariaLabel: configuracion.titulo,
      autoFocus: 'dialog',
    });
  }
}
