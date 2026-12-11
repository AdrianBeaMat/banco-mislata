import { booleanAttribute, Component, input, output, ViewEncapsulation } from '@angular/core';
import { MatProgressBar } from '@angular/material/progress-bar';

import { Boton } from '../boton/boton';
import { Mensajes } from '../mensajes/mensajes';

// La barra mientras carga, los errores si falla y el contenido al terminar.
@Component({
  selector: 'mlt-cargando',
  imports: [Boton, MatProgressBar, Mensajes],
  templateUrl: './cargando.html',
  styleUrl: './cargando.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-cargando' },
})
export class Cargando {
  /** Enseña la barra en lugar del contenido. */
  readonly cargando = input(false, { transform: booleanAttribute });
  /** Enseña la barra encima del contenido que ya había. */
  readonly recargando = input(false, { transform: booleanAttribute });
  readonly errores = input<readonly string[]>([]);
  /** Con errores, añade el botón «Reintentar», que avisa con (reintentar). */
  readonly reintentable = input(false, { transform: booleanAttribute });

  readonly reintentar = output<void>();
}
