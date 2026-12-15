import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CLIENTE_DEMO_ID, mensajesError } from '../../../../api/api';
import { CuentaApi } from '../../../../api/cuenta/cuenta-api';
import { CuentaBancariaFicha } from '../../../cuenta/componentes/cuenta-bancaria-ficha/cuenta-bancaria-ficha';
import { TarjetaFisica } from '../../../cuenta/componentes/tarjeta-fisica/tarjeta-fisica';
import { Boton } from '../../../../shared/ui/componentes/boton/boton';
import { CampoLectura } from '../../../../shared/ui/componentes/campo-lectura/campo-lectura';
import { Cargando } from '../../../../shared/ui/componentes/cargando/cargando';
import { Pagina } from '../../../../shared/ui/layout/pagina/pagina';

@Component({
  selector: 'mlt-inicio',
  imports: [
    Boton,
    CampoLectura,
    Cargando,
    CuentaBancariaFicha,
    MatCardModule,
    MatIconModule,
    Pagina,
    RouterLink,
    TarjetaFisica,
  ],
  templateUrl: './inicio.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Inicio {
  private readonly cuentaApi = inject(CuentaApi);

  readonly clienteId = signal(CLIENTE_DEMO_ID);

  readonly cuentasRecurso = this.cuentaApi.cuentasCliente(this.clienteId);

  // value() lanza si el recurso está en error: se consulta antes.
  readonly cuentas = computed(() =>
    this.cuentasRecurso.error() ? undefined : this.cuentasRecurso.value(),
  );

  readonly mensajes = computed(() => {
    const error = this.cuentasRecurso.error();
    return error ? mensajesError(error) : [];
  });

  readonly tarjetas = computed(() =>
    (this.cuentas() ?? []).flatMap((cuenta) =>
      cuenta.tarjetas.map((tarjeta) => ({ tarjeta, cuenta })),
    ),
  );

  readonly totalSaldo = computed(() =>
    (this.cuentas() ?? []).reduce((total, cuenta) => total + cuenta.saldo, 0),
  );
}
