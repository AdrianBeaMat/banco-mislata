import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Mensajes } from '../mensajes/mensajes';

@Component({
  selector: 'mlt-cargando',
  imports: [MatProgressBarModule, Mensajes],
  templateUrl: './cargando.html',
  styleUrl: './cargando.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cargando {
  readonly cargando = input(false);
  readonly error = input<readonly string[]>([]);
}
