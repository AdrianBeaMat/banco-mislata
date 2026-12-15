import { Injectable, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Movimiento, TarjetaCuenta } from '../../../../api/cuenta/cuenta-detalle.model';
import { DatosDialogoMovimiento, DialogoMovimiento } from './dialogo-movimiento';

@Injectable({ providedIn: 'root' })
export class DialogoMovimientoService {
  private readonly dialogo = inject(MatDialog);

  abrir(movimiento: Movimiento, tarjeta?: TarjetaCuenta): void {
    this.dialogo.open<DialogoMovimiento, DatosDialogoMovimiento>(
      DialogoMovimiento,
      {
        width: '520px',
        maxWidth: '92vw',
        autoFocus: 'first-tabbable',
        data: { movimiento, tarjeta },
      },
    );
  }
}
