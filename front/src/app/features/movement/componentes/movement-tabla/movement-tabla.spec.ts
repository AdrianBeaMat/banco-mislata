import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { Component, DEFAULT_CURRENCY_CODE, LOCALE_ID, resource, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Movement } from '../../../../api/movement/movement.model';
import { Recurso } from '../../../../shared/ui/componentes/recurso/recurso';
import { MovementTabla } from './movement-tabla';

registerLocaleData(localeEs);

const INGRESO: Movement = {
  id: 'm2',
  date: '2026-10-05T12:10:00.123456789Z',
  concept: 'Nómina',
  amount: 1650.4,
  balance: 1700.4,
  merchant: null,
  reference: null,
  accountId: 'a1',
  cardId: null,
  terminalId: null,
  transferId: null,
};
const CARGO: Movement = {
  ...INGRESO,
  id: 'm1',
  date: '2026-10-01T12:00:00Z',
  concept: 'Alquiler',
  amount: -620,
  balance: 50,
};

@Component({
  imports: [MovementTabla],
  template: `
    <mlt-movement-tabla [movements]="movements()" (movementPulsado)="pulsados.push($event)" />
  `,
})
class Prueba {
  readonly movements = signal([INGRESO, CARGO]);
  readonly pulsados: Movement[] = [];
}

@Component({
  imports: [MovementTabla, Recurso],
  template: `<mlt-recurso [recurso]="recurso"><mlt-movement-tabla /></mlt-recurso>`,
})
class PruebaRecurso {
  readonly recurso = resource({ loader: async () => [CARGO] });
}

describe('MovementTabla', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: LOCALE_ID, useValue: 'es-ES' },
        { provide: DEFAULT_CURRENCY_CODE, useValue: 'EUR' },
      ],
    });
  });

  const filas = (elemento: HTMLElement) => [
    ...elemento.querySelectorAll<HTMLElement>('tbody tr[tabindex]'),
  ];
  const celdas = (fila: HTMLElement) =>
    [...fila.querySelectorAll('td')].map((td) => td.textContent?.replace(/\s+/g, ' ').trim());

  it('enseña la fecha, el concepto y el importe con su signo', async () => {
    const fixture = TestBed.createComponent(Prueba);
    await fixture.whenStable();
    const elemento = fixture.nativeElement as HTMLElement;

    const titulos = [...elemento.querySelectorAll('th')].map((th) => th.textContent?.trim());
    expect(titulos).toEqual(['Fecha', 'Concepto', 'Importe']);
    expect(filas(elemento).map(celdas)).toEqual([
      ['05/10/2026', 'Nómina', '+1.650,40 €'],
      ['01/10/2026', 'Alquiler', '-620,00 €'],
    ]);
  });

  it('avisa del movimiento pulsado', async () => {
    const fixture = TestBed.createComponent(Prueba);
    await fixture.whenStable();
    filas(fixture.nativeElement)[1].click();
    expect(fixture.componentInstance.pulsados).toEqual([CARGO]);
  });

  it('sin movimientos lo dice', async () => {
    const fixture = TestBed.createComponent(Prueba);
    fixture.componentInstance.movements.set([]);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('No hay movimientos.');
  });

  it('dentro de un mlt-recurso enseña sus datos', async () => {
    const fixture = TestBed.createComponent(PruebaRecurso);
    await fixture.whenStable();
    expect(filas(fixture.nativeElement).map(celdas)).toEqual([
      ['01/10/2026', 'Alquiler', '-620,00 €'],
    ]);
  });
});
