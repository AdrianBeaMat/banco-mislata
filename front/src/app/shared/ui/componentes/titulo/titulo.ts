import { booleanAttribute, Component, input, ViewEncapsulation } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

// El título de una página (tamanyo-xl, un <h1>) o de una de sus partes (un <h2>).
@Component({
  selector: 'mlt-titulo',
  imports: [MatIcon],
  templateUrl: './titulo.html',
  styleUrl: './titulo.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-titulo', '[class.c-titulo--tamanyo-xl]': 'tamanyoXl()' },
})
export class Titulo {
  readonly titulo = input.required<string>();
  readonly icono = input('');
  readonly descripcion = input('');
  readonly tamanyoXl = input(false, { alias: 'tamanyo-xl', transform: booleanAttribute });
}
