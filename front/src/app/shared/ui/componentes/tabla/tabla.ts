import { CurrencyPipe, DatePipe, NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  Component,
  computed,
  contentChildren,
  inject,
  input,
  output,
  ViewEncapsulation,
} from '@angular/core';
import { MatCard } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';

import { Recurso } from '../recurso/recurso';
import { Columna } from './columna';

// Una tabla con una <mlt-columna> por columna. Las filas son las de [filas] o, si no se pasan, los datos
// del mlt-recurso en el que esté.
@Component({
  selector: 'mlt-tabla',
  imports: [CurrencyPipe, DatePipe, MatCard, MatTableModule, NgTemplateOutlet],
  templateUrl: './tabla.html',
  styleUrl: './tabla.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-tabla' },
})
export class Tabla<T> {
  private readonly recurso = inject(Recurso, { optional: true });

  readonly filas = input<readonly T[] | null>();
  /** El nombre de la tabla para los lectores de pantalla. */
  readonly etiqueta = input('');
  readonly mensajeVacia = input('No hay datos.', { alias: 'mensaje-vacia' });
  readonly pulsable = input(false, { transform: booleanAttribute });

  readonly filaPulsada = output<T>();

  protected readonly columnas = contentChildren(Columna);
  protected readonly nombres = computed(() => this.columnas().map((_, i) => `columna-${i}`));
  protected readonly filasVisibles = computed(() => {
    const filas = this.filas();
    return (filas === undefined ? (this.recurso?.datos() as readonly T[] | null) : filas) ?? [];
  });

  // any porque las filas son de cualquier tipo y cada pipe de la plantilla pide el suyo
  protected valor(fila: T, columna: Columna): any {
    return (fila as Record<string, unknown>)[columna.campo()];
  }

  // Los botones y enlaces de una celda hacen lo suyo, sin pulsar además la fila
  protected pulsarConRaton(evento: Event, fila: T): void {
    if (this.pulsable() && !(evento.target as Element).closest('a, button')) {
      this.filaPulsada.emit(fila);
    }
  }

  protected pulsarConTeclado(evento: Event, fila: T): void {
    if (this.pulsable() && evento.target === evento.currentTarget) {
      evento.preventDefault(); // El espacio movería la página
      this.filaPulsada.emit(fila);
    }
  }
}
