import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { form, FormRoot, min, required } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';

import { AccountApi } from '../../../../api/account/account-api';
import { Account } from '../../../../api/account/account.model';
import { mensajesError } from '../../../../api/api';
import { Boton } from '../../../../shared/ui/componentes/boton/boton';
import { CampoEdicion } from '../../../../shared/ui/componentes/campo-edicion/campo-edicion';
import { Mensajes } from '../../../../shared/ui/componentes/mensajes/mensajes';
import { Recurso } from '../../../../shared/ui/componentes/recurso/recurso';
import { Tarjeta } from '../../../../shared/ui/componentes/tarjeta/tarjeta';
import { Titulo } from '../../../../shared/ui/componentes/titulo/titulo';
import { LayoutFormulario } from '../../../../shared/ui/layout/layout-formulario/layout-formulario';
import { Pagina } from '../../../../shared/ui/layout/pagina/pagina';
import { formatearIban } from '../../componentes/iban/iban-pipe';

interface DatosFormulario {
  iban: string;
  initialBalance: number | null;
}

// Crea una cuenta o, si la ruta lleva :id, cambia el número de esa. El saldo inicial solo se pide al crear.
@Component({
  imports: [
    Boton,
    CampoEdicion,
    FormRoot,
    LayoutFormulario,
    Mensajes,
    Pagina,
    Recurso,
    RouterLink,
    Tarjeta,
    Titulo,
  ],
  templateUrl: './account-formulario.html',
})
export class AccountFormulario {
  private readonly accountApi = inject(AccountApi);
  private readonly router = inject(Router);

  /** El :id de la ruta. Al crear no hay. */
  readonly id = input<string>();

  protected readonly recurso = this.accountApi.getAccount(this.id);
  private readonly account = computed(() =>
    this.recurso.hasValue() ? this.recurso.value() : undefined,
  );
  protected readonly cerrada = computed(() => this.account()?.closed === true);
  protected readonly editable = computed(
    () => !this.id() || (this.account() !== undefined && !this.cerrada()),
  );

  // Se rellena al llegar la cuenta. Si se vuelve a cargar la misma, se queda lo que se haya escrito.
  private readonly modelo = linkedSignal<Account | undefined, DatosFormulario>({
    source: this.account,
    computation: (account, anterior) =>
      anterior && anterior.source?.id === account?.id
        ? anterior.value
        : { iban: formatearIban(account?.iban ?? ''), initialBalance: null },
  });

  // Las reglas del número de cuenta las comprueba el servidor
  protected readonly formulario = form(
    this.modelo,
    (ruta) => {
      required(ruta.iban, { message: 'El número de cuenta es obligatorio.' });
      required(ruta.initialBalance, {
        message: 'El saldo inicial es obligatorio.',
        when: () => !this.id(),
      });
      min(ruta.initialBalance, 0, { message: 'El saldo inicial no puede ser negativo.' });
    },
    { submission: { action: () => this.guardar() } },
  );
  protected readonly errores = signal<string[]>([]);

  /** Adónde se va al guardar o cancelar: al detalle si se edita y al listado si se crea. */
  protected readonly destino = computed(() => {
    const id = this.id();
    return id ? ['/cuentas', id] : ['/cuentas'];
  });

  // Mientras no acaba, el formulario está enviándose y no se puede enviar otra vez
  private async guardar(): Promise<void> {
    const id = this.id();
    const { iban, initialBalance } = this.modelo();
    this.errores.set([]);
    try {
      if (id) {
        await this.accountApi.updateAccount(id, { iban });
      } else {
        await this.accountApi.createAccount({ iban, initialBalance: initialBalance! });
      }
    } catch (error) {
      this.errores.set(mensajesError(error));
      return;
    }
    await this.router.navigate(this.destino());
  }
}
