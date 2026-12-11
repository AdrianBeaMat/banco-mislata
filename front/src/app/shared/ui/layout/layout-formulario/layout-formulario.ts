import { Component, ViewEncapsulation } from '@angular/core';

// Va dentro de un <form>: coloca los campos (en dos columnas si caben) y, debajo a la derecha, los botones
// que lleven el atributo acciones.
@Component({
  selector: 'mlt-layout-formulario',
  templateUrl: './layout-formulario.html',
  styleUrl: './layout-formulario.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'l-formulario' },
})
export class LayoutFormulario {}
