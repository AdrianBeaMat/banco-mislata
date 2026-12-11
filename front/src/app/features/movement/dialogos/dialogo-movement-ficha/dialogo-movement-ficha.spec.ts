import { DATE_PIPE_DEFAULT_OPTIONS, registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { ApplicationRef, DEFAULT_CURRENCY_CODE, LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { Movement } from '../../../../api/movement/movement.model';
import { DialogoMovementFichaService } from './dialogo-movement-ficha-service';

registerLocaleData(localeEs);

const NOMINA: Movement = {
  id: 'm1',
  date: '2026-09-30T07:30:12.123456789Z',
  concept: 'Nómina de septiembre',
  amount: 11650.4,
  balance: 13400.4,
  merchant: null,
  reference: null,
  accountId: 'a1',
  cardId: null,
  terminalId: null,
  transferId: null,
};

describe('DialogoMovementFicha', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: LOCALE_ID, useValue: 'es-ES' },
        { provide: DEFAULT_CURRENCY_CODE, useValue: 'EUR' },
        // Para que la hora no dependa de la zona horaria de quien pasa los tests
        { provide: DATE_PIPE_DEFAULT_OPTIONS, useValue: { timezone: 'UTC' } },
      ],
    });
  });

  async function abrir(movement: Movement) {
    const referencia = TestBed.inject(DialogoMovementFichaService).open(
      { titulo: 'Movimiento' },
      movement,
    );
    await TestBed.inject(ApplicationRef).whenStable();
    return { referencia, ventana: document.querySelector<HTMLElement>('[role="dialog"]')! };
  }

  const datos = (ventana: HTMLElement) =>
    [...ventana.querySelectorAll('mlt-campo-lectura')].map((campo) =>
      ['dt', 'dd'].map((parte) =>
        campo.querySelector(parte)?.textContent?.replace(/\s+/g, ' ').trim(),
      ),
    );

  it('de un movimiento sin más datos enseña solo los que tienen todos', async () => {
    const { ventana } = await abrir(NOMINA);
    expect(ventana.getAttribute('aria-label')).toBe('Movimiento');
    expect(ventana.querySelector('h2')?.textContent).toBe('Movimiento');
    expect(datos(ventana)).toEqual([
      ['Concepto', 'Nómina de septiembre'],
      ['Fecha', '30/09/2026 07:30'],
      ['Tipo', 'Ingreso'],
      ['Importe', '+11.650,40 €'],
      ['Saldo posterior', '13.400,40 €'],
    ]);
  });

  it('de uno de tarjeta enseña el comercio, la referencia, la tarjeta y el terminal', async () => {
    const { ventana } = await abrir({
      ...NOMINA,
      amount: -84.35,
      merchant: 'Supermercado La Huerta',
      reference: 'OP-000127',
      cardId: 'tarjeta-1',
      terminalId: 'terminal-1',
    });
    expect(datos(ventana).slice(2)).toEqual([
      ['Tipo', 'Cargo'],
      ['Importe', '-84,35 €'],
      ['Saldo posterior', '13.400,40 €'],
      ['Comercio', 'Supermercado La Huerta'],
      ['Referencia', 'OP-000127'],
      ['Tarjeta', 'tarjeta-1'],
      ['Terminal', 'terminal-1'],
    ]);
  });

  it('de una transferencia enseña su identificador', async () => {
    const { ventana } = await abrir({ ...NOMINA, transferId: 'transferencia-1' });
    expect(datos(ventana).slice(5)).toEqual([['Transferencia', 'transferencia-1']]);
  });

  it('se puede cerrar desde código', async () => {
    const { referencia } = await abrir(NOMINA);
    const cerrado = firstValueFrom(referencia.afterClosed());
    referencia.close();
    await cerrado;
    expect(document.querySelector('[role="dialog"]')).toBeNull();
  });
});
