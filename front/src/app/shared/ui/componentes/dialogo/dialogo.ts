import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  input,
} from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

export interface ConfiguracionDialogo {
  readonly titulo: string;
  readonly width?: string;
  readonly maxWidth?: string;
}

@Component({
  selector: 'mlt-dialogo',
  imports: [MatDialogModule, MatIconButton, MatIconModule],
  templateUrl: './dialogo.html',
  styleUrl: './dialogo.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dialogo {
  readonly titulo = input.required<string>();
}
