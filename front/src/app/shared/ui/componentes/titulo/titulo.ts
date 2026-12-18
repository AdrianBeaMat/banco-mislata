import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

export type TamanoTitulo = 'normal' | 'xl';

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
  readonly tamano = input<TamanoTitulo>('normal');
}
