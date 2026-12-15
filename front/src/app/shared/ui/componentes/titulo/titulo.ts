import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'mlt-titulo',
  imports: [MatIconModule],
  templateUrl: './titulo.html',
  styleUrl: './titulo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Titulo {
  readonly titulo = input.required<string>();
  readonly descripcion = input('');
  readonly icono = input('account_balance');
}
