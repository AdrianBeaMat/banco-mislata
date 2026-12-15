import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Titulo } from '../../componentes/titulo/titulo';

@Component({
  selector: 'mlt-pagina',
  imports: [Titulo],
  templateUrl: './pagina.html',
  styleUrl: './pagina.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pagina {
  readonly titulo = input.required<string>();
  readonly descripcion = input('');
  readonly icono = input('account_balance');
}
