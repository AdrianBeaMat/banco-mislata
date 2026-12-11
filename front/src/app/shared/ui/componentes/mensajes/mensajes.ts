import { Component, input, ViewEncapsulation } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

// Una lista de mensajes de error. Sin mensajes no pinta nada, pero el role="alert" está siempre: los
// lectores de pantalla solo avisan de lo que aparece dentro de uno que ya existía.
@Component({
  selector: 'mlt-mensajes',
  imports: [MatIcon],
  templateUrl: './mensajes.html',
  styleUrl: './mensajes.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-mensajes', role: 'alert' },
})
export class Mensajes {
  readonly mensajes = input.required<readonly string[]>();
}
