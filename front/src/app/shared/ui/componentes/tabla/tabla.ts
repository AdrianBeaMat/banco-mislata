import { CurrencyPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { MatTableModule } from '@angular/material/table';

export interface ColumnaTabla {
  readonly clave: string;
  readonly titulo: string;
  readonly tipo?: 'texto' | 'moneda' | 'importe';
}

export type FilaTabla = Readonly<
  Record<string, string | number | boolean | null | undefined>
>;

@Component({
  selector: 'mlt-tabla',
  imports: [MatTableModule, CurrencyPipe],
  templateUrl: './tabla.html',
  styleUrl: './tabla.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tabla {
  readonly columnas = input.required<readonly ColumnaTabla[]>();
  readonly filas = input.required<readonly FilaTabla[]>();
  readonly seleccionable = input(false);
  readonly filaSeleccionada = output<FilaTabla>();

  readonly claves = computed(() => this.columnas().map((columna) => columna.clave));

  numero(fila: FilaTabla, clave: string): number {
    const valor = fila[clave];
    return typeof valor === 'number' ? valor : Number(valor ?? 0);
  }

  texto(fila: FilaTabla, clave: string): string {
    return String(fila[clave] ?? '');
  }

  seleccionar(fila: FilaTabla): void {
    if (this.seleccionable()) {
      this.filaSeleccionada.emit(fila);
    }
  }

  seleccionarConEspacio(fila: FilaTabla, evento: Event): void {
    evento.preventDefault();
    this.seleccionar(fila);
  }
}
