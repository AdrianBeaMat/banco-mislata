import { NgTemplateOutlet } from '@angular/common';
import { booleanAttribute, Component, input, model, ViewEncapsulation } from '@angular/core';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';

// Una tarjeta con título e icono opcionales. Con plegable, el título es un botón que esconde el contenido.
@Component({
  selector: 'mlt-tarjeta',
  imports: [MatCard, MatCardContent, MatIcon, NgTemplateOutlet],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-tarjeta' },
})
export class Tarjeta {
  readonly titulo = input('');
  readonly icono = input('');
  readonly plegable = input(false, { transform: booleanAttribute });
  readonly plegada = model(false);

  protected alternar(): void {
    this.plegada.update((plegada) => !plegada);
  }
}
