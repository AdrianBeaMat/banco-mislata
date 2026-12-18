import { NgTemplateOutlet } from '@angular/common';
import { HttpResourceRef } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  computed,
  contentChild,
  input,
} from '@angular/core';
import { Cargando } from '../cargando/cargando';

/**
 * Muestra la carga, los errores y los datos de un httpResource.
 *
 * El recurso se pasa desde la página (creado en un campo, no en la
 * plantilla) para no duplicar peticiones. Los datos se entregan al
 * contenido como contexto de una plantilla:
 *
 *   <mlt-recurso [recurso]="recurso" [error]="mensajes()">
 *     <ng-template let-datos>
 *       ...
 *     </ng-template>
 *   </mlt-recurso>
 *
 * Los mensajes de error se reciben desde fuera porque shared/ui no
 * depende de api/ (la página los obtiene con mensajesError()).
 */
@Component({
  selector: 'mlt-recurso',
  imports: [Cargando, NgTemplateOutlet],
  templateUrl: './recurso.html',
  styleUrl: './recurso.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Recurso {
  readonly recurso = input.required<HttpResourceRef<unknown>>();
  readonly error = input<readonly string[]>([]);

  readonly contenido = contentChild(TemplateRef);

  readonly mensajes = computed(() => {
    const mensajes = this.error();

    if (mensajes.length) {
      return mensajes;
    }

    return this.recurso().error() ? ['No se ha podido cargar.'] : [];
  });
}
