import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CuentaResumen } from '../../../../api/cuenta/cuenta-detalle.model';

// =============================================================
// mlt-cuenta-bancaria-ficha
// Ficha de cuenta para el inicio: alias, IBAN, saldos, estado
// y cuántas tarjetas tiene. No pide datos: los recibe por entrada.
// =============================================================

@Component({
  selector: 'mlt-cuenta-bancaria-ficha',
  imports: [CurrencyPipe, MatIconModule],
  templateUrl: './cuenta-bancaria-ficha.html',
  styleUrl: './cuenta-bancaria-ficha.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'c-cuenta-ficha-host' },
})
export class CuentaBancariaFicha {
  readonly cuenta = input.required<CuentaResumen>();

  etiquetaTarjetas(): string {
    const numero = this.cuenta().tarjetas.length;
    return numero === 1 ? '1 tarjeta' : `${numero} tarjetas`;
  }
}
