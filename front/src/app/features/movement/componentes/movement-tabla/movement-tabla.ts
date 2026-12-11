import { Component, input, output } from '@angular/core';

import { Movement } from '../../../../api/movement/movement.model';
import { Columna } from '../../../../shared/ui/componentes/tabla/columna';
import { Tabla } from '../../../../shared/ui/componentes/tabla/tabla';

// La tabla de los movimientos de una cuenta. Como en mlt-tabla, son los de [movements] o, si no se pasan,
// los datos del mlt-recurso en el que esté.
@Component({
  selector: 'mlt-movement-tabla',
  imports: [Columna, Tabla],
  templateUrl: './movement-tabla.html',
})
export class MovementTabla {
  readonly movements = input<readonly Movement[]>();

  readonly movementPulsado = output<Movement>();
}
