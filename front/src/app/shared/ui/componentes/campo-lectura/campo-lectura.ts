import { Component, computed, input, ViewEncapsulation } from '@angular/core';

// Un dato con su etiqueta, de solo lectura. El formato lo pone quien lo usa, con un pipe.
@Component({
  selector: 'mlt-campo-lectura',
  templateUrl: './campo-lectura.html',
  styleUrl: './campo-lectura.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-campo-lectura' },
})
export class CampoLectura {
  readonly etiqueta = input.required<string>();
  readonly valor = input.required<string | number | null | undefined>();

  protected readonly texto = computed(() => {
    const valor = this.valor();
    return valor === null || valor === undefined || valor === '' ? '—' : valor;
  });
}
