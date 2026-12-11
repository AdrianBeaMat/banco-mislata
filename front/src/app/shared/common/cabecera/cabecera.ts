import { booleanAttribute, Component, input, output, ViewEncapsulation } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink } from '@angular/router';

// La cabecera del marco. Con con-menu lleva el botón que abre y cierra el menú lateral.
@Component({
  selector: 'mlt-cabecera',
  imports: [MatIcon, MatIconButton, MatToolbar, RouterLink],
  templateUrl: './cabecera.html',
  styleUrl: './cabecera.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-cabecera' },
})
export class Cabecera {
  readonly conMenu = input(false, { alias: 'con-menu', transform: booleanAttribute });
  readonly menuAbierto = input(false);

  readonly menuPulsado = output<void>();
}
