import { booleanAttribute, contentChild, Directive, input, TemplateRef } from '@angular/core';

export type FormatoColumna = 'texto' | 'importe' | 'fecha';

// Una columna de mlt-tabla. No pinta nada: le dice a la tabla qué enseñar y cómo. Para una celda con algo
// más que un dato (botones, otro formato), lleva dentro un <ng-template let-fila>.
@Directive({ selector: 'mlt-columna' })
export class Columna {
  readonly titulo = input.required<string>();
  /** La propiedad de la fila que se enseña. */
  readonly campo = input('');
  readonly formato = input<FormatoColumna>('texto');
  /** En los importes, distingue los que suman de los que restan con + o - y un color. */
  readonly conSigno = input(false, { alias: 'con-signo', transform: booleanAttribute });
  readonly destacada = input(false, { transform: booleanAttribute });
  readonly secundaria = input(false, { transform: booleanAttribute });

  readonly plantilla = contentChild(TemplateRef);
}
