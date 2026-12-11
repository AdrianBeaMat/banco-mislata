import { Component, computed, inject, input, ResourceRef, ViewEncapsulation } from '@angular/core';

import { Cargando } from '../cargando/cargando';
import { MENSAJES_ERROR } from './mensajes-error';

// Enseña la carga, los errores o el contenido de un httpResource. Lo que va dentro puede inyectar Recurso
// y leer datos(), que es lo que hace mlt-tabla.
@Component({
  selector: 'mlt-recurso',
  imports: [Cargando],
  templateUrl: './recurso.html',
  styleUrl: './recurso.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-recurso' },
})
export class Recurso {
  private readonly mensajesError = inject(MENSAJES_ERROR);

  readonly recurso = input.required<ResourceRef<unknown>>();

  // value() lanza si el recurso está en error; hasValue() no
  readonly datos = computed(() => {
    const recurso = this.recurso();
    return recurso.hasValue() ? recurso.value() : undefined;
  });

  protected readonly cargando = computed(
    () => this.recurso().isLoading() && !this.recurso().hasValue(),
  );
  protected readonly recargando = computed(
    () => this.recurso().isLoading() && this.recurso().hasValue(),
  );
  protected readonly errores = computed(() =>
    this.recurso().status() === 'error' ? this.mensajesError(this.recurso().error()) : [],
  );
}
