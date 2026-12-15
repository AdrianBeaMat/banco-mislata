import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TarjetaCuenta } from '../../../../api/cuenta/cuenta-detalle.model';

// =============================================================
// mlt-tarjeta-fisica
// Tarjeta bancaria dibujada con CSS: chip, contacto, número,
// titular, caducidad y estado.
// =============================================================

@Component({
  selector: 'mlt-tarjeta-fisica',
  imports: [MatIconModule],
  templateUrl: './tarjeta-fisica.html',
  styleUrl: './tarjeta-fisica.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'c-tarjeta-fisica-host' },
})
export class TarjetaFisica {
  readonly tarjeta = input.required<TarjetaCuenta>();

  readonly numeroEnGrupos = computed(() =>
    this.tarjeta()
      .numero.replace(/\s/g, '')
      .replace(/(.{4})/g, '$1 ')
      .trim(),
  );

  readonly estadoEtiqueta = computed(() => {
    const estado = this.tarjeta().estado.toUpperCase();

    if (estado === 'ACTIVA') return 'Activa';
    if (estado === 'BLOQUEADA') return 'Bloqueada';
    if (estado === 'CANCELADA') return 'Cancelada';

    return estado.charAt(0).toUpperCase() + estado.slice(1).toLowerCase();
  });

  readonly claseEstado = computed(() => {
    const estado = this.tarjeta().estado.toUpperCase();

    if (estado === 'ACTIVA') return 'c-tarjeta-fisica__estado--activa';
    if (estado === 'BLOQUEADA') return 'c-tarjeta-fisica__estado--bloqueada';

    return 'c-tarjeta-fisica__estado--cancelada';
  });

  readonly noActiva = computed(() => this.claseEstado() !== 'c-tarjeta-fisica__estado--activa');
}
