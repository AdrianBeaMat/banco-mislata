import { Component, computed, input, ViewEncapsulation } from '@angular/core';

export type FuncionBoton = 'normal' | 'alternativa' | 'peligrosa';
export type ImportanciaBoton = 'primaria' | 'secundaria' | 'terciaria';

// El botón de la app. También vale en un enlace: <a boton routerLink="...">.
@Component({
  selector: 'button[boton], a[boton]',
  templateUrl: './boton.html',
  styleUrl: './boton.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-boton', '[class]': 'modificadores()' },
})
export class Boton {
  readonly funcion = input<FuncionBoton>('normal');
  readonly importancia = input<ImportanciaBoton>('primaria');

  protected readonly modificadores = computed(
    () => `c-boton--funcion-${this.funcion()} c-boton--importancia-${this.importancia()}`,
  );
}
