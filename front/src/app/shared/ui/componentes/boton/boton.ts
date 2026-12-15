import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';

export type FuncionBoton = 'normal' | 'alternativa' | 'peligrosa';

@Component({
  selector: 'button[boton], a[boton]',
  template: '<ng-content />',
  styleUrl: './boton.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'c-boton',
    '[class.c-boton--funcion-normal]': "funcion() === 'normal'",
    '[class.c-boton--funcion-alternativa]': "funcion() === 'alternativa'",
    '[class.c-boton--funcion-peligrosa]': "funcion() === 'peligrosa'",
  },
})
export class Boton {
  readonly funcion = input<FuncionBoton>('normal');
}
