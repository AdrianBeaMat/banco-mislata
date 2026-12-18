import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  signal,
} from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'mlt-tarjeta',
  imports: [MatCardModule, MatIconModule, MatIconButton],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tarjeta {
  readonly titulo = input.required<string>();
  readonly icono = input('');
  readonly plegable = input(false, { transform: booleanAttribute });

  readonly plegada = signal(false);

  alternar(): void {
    if (this.plegable()) {
      this.plegada.update((plegada) => !plegada);
    }
  }
}
