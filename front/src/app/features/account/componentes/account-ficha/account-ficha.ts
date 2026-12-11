import { CurrencyPipe } from '@angular/common';
import { booleanAttribute, Component, input, output, ViewEncapsulation } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

import { Account } from '../../../../api/account/account.model';
import { Boton } from '../../../../shared/ui/componentes/boton/boton';
import { CampoLectura } from '../../../../shared/ui/componentes/campo-lectura/campo-lectura';
import { Tarjeta } from '../../../../shared/ui/componentes/tarjeta/tarjeta';
import { IbanPipe } from '../iban/iban-pipe';

// Una cuenta del listado, con su saldo y lo que se puede hacer con ella. Cerrarla es cosa de quien la usa.
@Component({
  selector: 'mlt-account-ficha',
  imports: [Boton, CampoLectura, CurrencyPipe, IbanPipe, MatIcon, RouterLink, Tarjeta],
  templateUrl: './account-ficha.html',
  styleUrl: './account-ficha.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-account-ficha' },
})
export class AccountFicha {
  readonly account = input.required<Account>();
  /** Desactiva el botón de cerrar, mientras se cierra una cuenta. */
  readonly ocupada = input(false, { transform: booleanAttribute });

  readonly cerrarPulsado = output<Account>();
}
