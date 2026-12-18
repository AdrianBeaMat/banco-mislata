import { inject, Injectable } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Movimiento, TarjetaCuenta } from '../../../../api/cuenta/cuenta.model';
import {
  CONFIGURACION_DIALOGO_MOVIMIENTO,
  DatosDialogoMovimiento,
  DialogoMovimiento,
} from './dialogo-movimiento';

@Injectable({ providedIn: 'root' })
export class DialogoMovimientoService {
  private readonly dialog = inject(MatDialog);

  abrir(
    movimiento: Movimiento,
    tarjeta?: TarjetaCuenta,
  ): MatDialogRef<DialogoMovimiento> {
    return this.dialog.open<DialogoMovimiento, DatosDialogoMovimiento>(
      DialogoMovimiento,
      {
        width: CONFIGURACION_DIALOGO_MOVIMIENTO.width,
        maxWidth: CONFIGURACION_DIALOGO_MOVIMIENTO.maxWidth,
        autoFocus: 'dialog',
        data: { movimiento, tarjeta },
      },
    );
  }
}
