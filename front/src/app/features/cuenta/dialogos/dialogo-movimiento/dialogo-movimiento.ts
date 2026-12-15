import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { Movimiento, TarjetaCuenta } from '../../../../api/cuenta/cuenta-detalle.model';
import { CampoLectura } from '../../../../shared/ui/componentes/campo-lectura/campo-lectura';

export interface DatosDialogoMovimiento {
  movimiento: Movimiento;
  tarjeta?: TarjetaCuenta;
}

@Component({
  selector: 'mlt-dialogo-movimiento',
  imports: [
    CampoLectura,
    CurrencyPipe,
    DatePipe,
    MatButtonModule,
    MatDialogModule,
  ],
  templateUrl: './dialogo-movimiento.html',
  styleUrl: './dialogo-movimiento.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogoMovimiento {
  readonly datos = inject<DatosDialogoMovimiento>(MAT_DIALOG_DATA);
  readonly movimiento = this.datos.movimiento;
  readonly tarjeta = this.datos.tarjeta;

  readonly esIngreso = this.movimiento.importe >= 0;
  readonly tipo = this.movimiento.tipo === 'INGRESO' ? 'Ingreso' : 'Gasto';
}
