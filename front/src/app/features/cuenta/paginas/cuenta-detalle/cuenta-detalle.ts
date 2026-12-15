import { formatDate } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { mensajesError } from '../../../../api/api';
import { CuentaApi } from '../../../../api/cuenta/cuenta-api';
import { Boton } from '../../../../shared/ui/componentes/boton/boton';
import { CampoLectura } from '../../../../shared/ui/componentes/campo-lectura/campo-lectura';
import { Cargando } from '../../../../shared/ui/componentes/cargando/cargando';
import { Mensajes } from '../../../../shared/ui/componentes/mensajes/mensajes';
import {
  ColumnaTabla,
  FilaTabla,
  Tabla,
} from '../../../../shared/ui/componentes/tabla/tabla';
import { Pagina } from '../../../../shared/ui/layout/pagina/pagina';
import { DialogoMovimientoService } from '../../dialogos/dialogo-movimiento/dialogo-movimiento.service';
import { TarjetaFisica } from '../../componentes/tarjeta-fisica/tarjeta-fisica';

const MOVIMIENTOS_VISIBLES = 5;
const MOVIMIENTOS_MAXIMO = 30;

@Component({
  selector: 'mlt-cuenta-detalle',
  imports: [
    Boton,
    CampoLectura,
    Cargando,
    MatCardModule,
    MatIconModule,
    Mensajes,
    Pagina,
    Tabla,
    TarjetaFisica,
  ],
  templateUrl: './cuenta-detalle.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CuentaDetalle {
  private readonly cuentaApi = inject(CuentaApi);
  private readonly dialogoMovimiento = inject(DialogoMovimientoService);

  readonly id = input.required<string>();

  readonly cuentaId = computed(() => {
    const id = Number(this.id());
    return Number.isFinite(id) && id > 0 ? id : undefined;
  });

  readonly detalle = this.cuentaApi.detalle(this.cuentaId);

  // value() lanza si el recurso está en error: se consulta antes.
  readonly cuenta = computed(() =>
    this.detalle.error() ? undefined : this.detalle.value(),
  );

  readonly mensajes = computed(() => {
    const error = this.detalle.error();
    return error ? mensajesError(error) : [];
  });

  readonly descripcion = computed(() => {
    const cuenta = this.cuenta();

    if (cuenta) {
      return `${cuenta.alias} · ${cuenta.iban}`;
    }

    if (this.mensajes().length) {
      return 'No se ha podido cargar la cuenta';
    }

    return this.cuentaId()
      ? 'Consultando la cuenta…'
      : 'El identificador de la cuenta no es válido';
  });

  readonly movimientos = computed(() => this.cuenta()?.movimientos ?? []);

  readonly mostrarTodos = signal(false);

  readonly movimientosVisibles = computed(() =>
    this.mostrarTodos()
      ? this.movimientos()
      : this.movimientos().slice(0, MOVIMIENTOS_VISIBLES),
  );

  readonly hayMasMovimientos = computed(
    () => this.movimientos().length > MOVIMIENTOS_VISIBLES,
  );

  readonly limiteAlcanzado = computed(
    () => this.movimientos().length >= MOVIMIENTOS_MAXIMO,
  );

  readonly columnasMovimientos: readonly ColumnaTabla[] = [
    { clave: 'fecha', titulo: 'Fecha' },
    { clave: 'concepto', titulo: 'Concepto' },
    { clave: 'importe', titulo: 'Importe', tipo: 'importe' },
  ];

  readonly filasMovimientos = computed<readonly FilaTabla[]>(() =>
    this.movimientosVisibles().map((movimiento) => ({
      id: movimiento.id,
      fecha: formatDate(movimiento.fecha, 'dd/MM/yyyy', 'es-ES'),
      concepto: movimiento.concepto,
      importe: movimiento.importe,
    })),
  );

  alternarMovimientos(): void {
    this.mostrarTodos.update((valor) => !valor);
  }

  abrirMovimiento(fila: FilaTabla): void {
    const id = Number(fila['id']);
    const movimiento = this.movimientos().find((elemento) => elemento.id === id);

    if (!movimiento) {
      return;
    }

    const tarjeta = this.cuenta()?.tarjetas.find(
      (elemento) => elemento.id === movimiento.tarjetaId,
    );

    this.dialogoMovimiento.abrir(movimiento, tarjeta);
  }
}
