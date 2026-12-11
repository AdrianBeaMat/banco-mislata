import { Component, inject, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

import { AccountApi } from '../../../../api/account/account-api';
import { Account } from '../../../../api/account/account.model';
import { mensajesError } from '../../../../api/api';
import { Boton } from '../../../../shared/ui/componentes/boton/boton';
import { Recurso } from '../../../../shared/ui/componentes/recurso/recurso';
import { Titulo } from '../../../../shared/ui/componentes/titulo/titulo';
import { DialogoConfirmarService } from '../../../../shared/ui/dialogos/dialogo-confirmar/dialogo-confirmar-service';
import { DialogoMensajeService } from '../../../../shared/ui/dialogos/dialogo-mensaje/dialogo-mensaje-service';
import { Pagina } from '../../../../shared/ui/layout/pagina/pagina';
import { AccountFicha } from '../../componentes/account-ficha/account-ficha';
import { formatearIban } from '../../componentes/iban/iban-pipe';

// La pantalla de inicio: todas las cuentas, también las cerradas.
@Component({
  imports: [AccountFicha, Boton, MatIcon, Pagina, Recurso, RouterLink, Titulo],
  templateUrl: './account-listado.html',
})
export class AccountListado {
  private readonly accountApi = inject(AccountApi);
  private readonly dialogoConfirmarService = inject(DialogoConfirmarService);
  private readonly dialogoMensajeService = inject(DialogoMensajeService);

  protected readonly recurso = this.accountApi.getAccounts();
  protected readonly cerrando = signal(false);

  protected async cerrar(account: Account): Promise<void> {
    const aceptado = await this.dialogoConfirmarService.open(
      { titulo: 'Cerrar cuenta' },
      `Se cerrará la cuenta ${formatearIban(account.iban)}. No se puede volver a abrir.`,
    );
    if (!aceptado) {
      return;
    }

    this.cerrando.set(true);
    try {
      await this.accountApi.closeAccount(account.id);
      this.recurso.reload();
    } catch (error) {
      // En un diálogo, porque la cuenta puede estar lejos del principio de la página
      this.dialogoMensajeService.open(
        { titulo: 'No se ha podido cerrar la cuenta' },
        mensajesError(error).join(' '),
      );
    } finally {
      this.cerrando.set(false);
    }
  }
}
