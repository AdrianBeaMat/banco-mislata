import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
} from '@angular/core';

export type TipoColumna = 'texto' | 'moneda' | 'importe';

/**
 * Declara una columna dentro de mlt-tabla. No pinta nada por sí misma:
 * mlt-tabla lee sus entradas para construir las columnas de Material.
 */
@Component({
  selector: 'mlt-columna',
  template: '',
  styleUrl: './columna.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Columna {
  readonly campo = input.required<string>();
  readonly titulo = input.required<string>();
  readonly tipo = input<TipoColumna>('texto');
  readonly destacada = input(false, { transform: booleanAttribute });
  readonly secundaria = input(false, { transform: booleanAttribute });
  readonly numerico = input(false, { transform: booleanAttribute });
}
