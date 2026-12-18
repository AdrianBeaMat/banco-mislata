import { CurrencyPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  contentChildren,
  input,
  output,
} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { Columna, TipoColumna } from '../columna/columna';

export type RegistroTabla = Readonly<Record<string, unknown>>;

@Component({
  selector: 'mlt-tabla',
  imports: [CurrencyPipe, MatCardModule, MatTableModule],
  templateUrl: './tabla.html',
  styleUrl: './tabla.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tabla {
  readonly datos = input<readonly RegistroTabla[]>([]);
  readonly pulsable = input(false, { transform: booleanAttribute });
  readonly filaPulsada = output<RegistroTabla>();

  readonly columnasDefinidas = contentChildren(Columna);

  readonly campos = computed(() =>
    this.columnasDefinidas().map((columna) => columna.campo()),
  );

  numero(fila: RegistroTabla, campo: string): number {
    const valor = fila[campo];
    return typeof valor === 'number' ? valor : Number(valor ?? 0);
  }

  texto(fila: RegistroTabla, campo: string): string {
    return String(fila[campo] ?? '');
  }

  esNumerica(tipo: TipoColumna, numerico: boolean): boolean {
    return numerico || tipo === 'moneda' || tipo === 'importe';
  }

  seleccionar(fila: RegistroTabla): void {
    if (this.pulsable()) {
      this.filaPulsada.emit(fila);
    }
  }

  seleccionarConEspacio(fila: RegistroTabla, evento: Event): void {
    if (!this.pulsable()) {
      return;
    }

    evento.preventDefault();
    this.filaPulsada.emit(fila);
  }
}
