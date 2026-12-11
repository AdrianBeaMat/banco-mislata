import { Component, output, ViewEncapsulation } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatListItem, MatListItemIcon, MatNavList } from '@angular/material/list';
import { RouterLink, RouterLinkActive } from '@angular/router';

// Las opciones del menú.
@Component({
  selector: 'mlt-menu-lateral',
  imports: [MatIcon, MatListItem, MatListItemIcon, MatNavList, RouterLink, RouterLinkActive],
  templateUrl: './menu-lateral.html',
  styleUrl: './menu-lateral.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-menu-lateral' },
})
export class MenuLateral {
  readonly opcionPulsada = output<void>();

  protected readonly opciones = [
    { titulo: 'Cuentas', icono: 'account_balance_wallet', ruta: '/cuentas' },
  ];
}
