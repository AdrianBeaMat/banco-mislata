import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { Movimiento, TarjetaCuenta } from '../../../../api/cuenta/cuenta.model';
import { Boton } from '../../../../shared/ui/componentes/boton/boton';
import { CampoLectura } from '../../../../shared/ui/componentes/campo-lectura/campo-lectura';
import {
  ConfiguracionDialogo,
  Dialogo,
} from '../../../../shared/ui/componentes/dialogo/dialogo';

export interface DatosDialogoMovimiento {
  movimiento: Movimiento;
  tarjeta?: TarjetaCuenta;
}

export const CONFIGURACION_DIALOGO_MOVIMIENTO: ConfiguracionDialogo = {
  titulo: 'Detalle del movimiento',
  width: '520px',
  maxWidth: '90vw',
};

@Component({
  imports: [Boton, CampoLectura, CurrencyPipe, DatePipe, Dialogo, MatDialogModule],
  templateUrl: './dialogo-movimiento.html',
  styleUrl: './dialogo-movimiento.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogoMovimiento {
  private readonly datos = inject<DatosDialogoMovimiento>(MAT_DIALOG_DATA);

  readonly configuracion = CONFIGURACION_DIALOGO_MOVIMIENTO;
  readonly movimiento = this.datos.movimiento;
  readonly tarjeta = this.datos.tarjeta;

  readonly esIngreso = this.movimiento.importe >= 0;
  readonly tipo = this.movimiento.tipo === 'INGRESO' ? 'Ingreso' : 'Gasto';
}
