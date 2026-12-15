import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'mlt-campo-lectura',
  imports: [CurrencyPipe],
  templateUrl: './campo-lectura.html',
  styleUrl: './campo-lectura.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CampoLectura {
  readonly etiqueta = input.required<string>();
  readonly valor = input.required<string | number | null>();
  readonly moneda = input(false);
  readonly tamano = input<'normal' | 'pequeno'>('normal');
}
