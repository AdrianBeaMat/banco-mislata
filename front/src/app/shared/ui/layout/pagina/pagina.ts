import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'mlt-pagina',
  templateUrl: './pagina.html',
  styleUrl: './pagina.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pagina {}
