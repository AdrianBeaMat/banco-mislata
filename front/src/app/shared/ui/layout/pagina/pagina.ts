import { Component, ViewEncapsulation } from '@angular/core';

// El contenedor de una página: pone sus partes una debajo de otra y limita el ancho.
@Component({
  selector: 'mlt-pagina',
  templateUrl: './pagina.html',
  styleUrl: './pagina.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'l-pagina' },
})
export class Pagina {}
