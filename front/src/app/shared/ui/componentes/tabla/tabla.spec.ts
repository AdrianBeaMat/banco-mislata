import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { Component, DEFAULT_CURRENCY_CODE, LOCALE_ID, resource, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Recurso } from '../recurso/recurso';
import { Columna } from './columna';
import { Tabla } from './tabla';

registerLocaleData(localeEs);

interface Apunte {
  dia: string;
  texto: string;
  total: number;
}

const APUNTES: Apunte[] = [
  { dia: '2026-10-05T09:10:00Z', texto: 'Venta', total: 1250.5 },
  { dia: '2026-10-04T09:10:00Z', texto: 'Compra', total: -30 },
];

@Component({
  imports: [Columna, Tabla],
  template: `
    <mlt-tabla
      [filas]="filas()"
      [pulsable]="pulsable()"
      etiqueta="Apuntes"
      mensaje-vacia="No hay apuntes."
      (filaPulsada)="pulsadas.push($event)"
    >
      <mlt-columna campo="dia" titulo="Día" formato="fecha" secundaria />
      <mlt-columna campo="texto" titulo="Texto" destacada />
      <mlt-columna campo="total" titulo="Total" formato="importe" con-signo />
      <mlt-columna campo="total" titulo="Sin signo" formato="importe" />
      <mlt-columna titulo="Acciones">
        <ng-template let-fila>
          <button type="button">Ver {{ fila.texto }}</button>
        </ng-template>
      </mlt-columna>
    </mlt-tabla>
  `,
})
class Prueba {
  readonly filas = signal<Apunte[] | null>(APUNTES);
  readonly pulsable = signal(true);
  readonly pulsadas: Apunte[] = [];
}

@Component({
  imports: [Columna, Recurso, Tabla],
  template: `
    <mlt-recurso [recurso]="recurso">
      <mlt-tabla><mlt-columna campo="texto" titulo="Texto" /></mlt-tabla>
    </mlt-recurso>
  `,
})
class PruebaRecurso {
  readonly recurso = resource({ loader: async () => APUNTES });
}

describe('Tabla', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: LOCALE_ID, useValue: 'es-ES' },
        { provide: DEFAULT_CURRENCY_CODE, useValue: 'EUR' },
      ],
    });
  });

  async function pintar() {
    const fixture = TestBed.createComponent(Prueba);
    await fixture.whenStable();
    const elemento = fixture.nativeElement as HTMLElement;
    return { fixture, prueba: fixture.componentInstance, elemento };
  }

  const filas = (elemento: HTMLElement) => [
    ...elemento.querySelectorAll<HTMLElement>('tr.c-tabla__fila'),
  ];
  const celdas = (fila: HTMLElement) =>
    [...fila.querySelectorAll('td')].map((td) => td.textContent?.replace(/\s+/g, ' ').trim());

  function teclear(elemento: HTMLElement, key: string) {
    const evento = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
    elemento.dispatchEvent(evento);
    return evento;
  }

  it('pinta los títulos y cada celda con el formato de su columna', async () => {
    const { elemento } = await pintar();
    const titulos = [...elemento.querySelectorAll('th')].map((th) => th.textContent?.trim());
    expect(titulos).toEqual(['Día', 'Texto', 'Total', 'Sin signo', 'Acciones']);
    expect(filas(elemento).map(celdas)).toEqual([
      ['05/10/2026', 'Venta', '+1.250,50 €', '1.250,50 €', 'Ver Venta'],
      ['04/10/2026', 'Compra', '-30,00 €', '-30,00 €', 'Ver Compra'],
    ]);
  });

  it('avisa de la fila pulsada con el ratón, Enter o espacio', async () => {
    const { prueba, elemento } = await pintar();
    const [venta, compra] = filas(elemento);
    expect(venta.tabIndex).toBe(0);

    venta.click();
    teclear(compra, 'Enter');
    const espacio = teclear(venta, ' ');
    expect(prueba.pulsadas).toEqual([APUNTES[0], APUNTES[1], APUNTES[0]]);
    expect(espacio.defaultPrevented).toBe(true);
  });

  it('un botón de una celda no pulsa la fila', async () => {
    const { prueba, elemento } = await pintar();
    const boton = filas(elemento)[0].querySelector('button')!;
    boton.click();
    const enter = teclear(boton, 'Enter');
    expect(prueba.pulsadas).toEqual([]);
    expect(enter.defaultPrevented).toBe(false);
  });

  it('si no es pulsable, las filas ni tienen foco ni avisan', async () => {
    const { fixture, prueba, elemento } = await pintar();
    prueba.pulsable.set(false);
    await fixture.whenStable();

    const [venta] = filas(elemento);
    venta.click();
    teclear(venta, 'Enter');
    expect(venta.hasAttribute('tabindex')).toBe(false);
    expect(prueba.pulsadas).toEqual([]);
  });

  it('sin filas enseña el mensaje', async () => {
    const { fixture, prueba, elemento } = await pintar();
    for (const vacia of [[], null]) {
      prueba.filas.set(vacia);
      await fixture.whenStable();
      expect(filas(elemento)).toEqual([]);
      expect(elemento.querySelector('table')?.textContent).toContain('No hay apuntes.');
    }
  });

  it('dentro de un mlt-recurso enseña sus datos', async () => {
    const fixture = TestBed.createComponent(PruebaRecurso);
    await fixture.whenStable();
    expect(filas(fixture.nativeElement).map(celdas)).toEqual([['Venta'], ['Compra']]);
  });
});
