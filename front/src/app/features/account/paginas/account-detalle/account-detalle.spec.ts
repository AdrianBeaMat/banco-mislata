import { registerLocaleData } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import localeEs from '@angular/common/locales/es';
import { DEFAULT_CURRENCY_CODE, LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Account } from '../../../../api/account/account.model';
import { mensajesError } from '../../../../api/api';
import { Movement } from '../../../../api/movement/movement.model';
import { MENSAJES_ERROR } from '../../../../shared/ui/componentes/recurso/mensajes-error';
import { DialogoMovementFichaService } from '../../../movement/dialogos/dialogo-movement-ficha/dialogo-movement-ficha-service';
import { AccountDetalle } from './account-detalle';

registerLocaleData(localeEs);

const ACCOUNT: Account = {
  id: 'a1',
  iban: 'ES8099990001450000000001',
  balance: 12648.13,
  closed: false,
  clientId: 'c1',
};
const MOVEMENT: Movement = {
  id: 'm1',
  date: '2026-10-05T09:10:00Z',
  concept: 'Recibo de la luz',
  amount: -47.92,
  balance: 12648.13,
  merchant: null,
  reference: null,
  accountId: 'a1',
  cardId: null,
  terminalId: null,
  transferId: null,
};

describe('AccountDetalle', () => {
  const abrirFicha = vi.fn();

  beforeEach(() => {
    abrirFicha.mockReset();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: LOCALE_ID, useValue: 'es-ES' },
        { provide: DEFAULT_CURRENCY_CODE, useValue: 'EUR' },
        { provide: MENSAJES_ERROR, useValue: mensajesError },
        { provide: DialogoMovementFichaService, useValue: { open: abrirFicha } },
      ],
    });
  });

  function pintar() {
    const fixture = TestBed.createComponent(AccountDetalle);
    fixture.componentRef.setInput('id', 'a1');
    TestBed.tick();
    const http = TestBed.inject(HttpTestingController);
    return {
      fixture,
      elemento: fixture.nativeElement as HTMLElement,
      peticionAccount: http.expectOne('/api/Account/a1'),
      peticionMovements: http.expectOne('/api/Movement?accountId=a1'),
    };
  }

  async function pintarCon(account: Account) {
    const { fixture, elemento, peticionAccount, peticionMovements } = pintar();
    peticionAccount.flush(account);
    peticionMovements.flush([MOVEMENT]);
    await fixture.whenStable();
    return elemento;
  }

  const datos = (elemento: HTMLElement) =>
    [...elemento.querySelectorAll('dd')].map((dd) => dd.textContent?.replace(/\s/g, ' '));

  it('enseña los datos de la cuenta, y deja volver y editar', async () => {
    const elemento = await pintarCon(ACCOUNT);
    expect(datos(elemento)).toEqual(['ES80 9999 0001 4500 0000 0001', '12.648,13 €', 'Abierta']);
    expect(elemento.querySelector('a[href="/cuentas"]')).not.toBeNull();
    expect(elemento.querySelector('a[href="/cuentas/a1/editar"]')).not.toBeNull();
  });

  it('una cuenta cerrada conserva los movimientos y no se puede editar', async () => {
    const elemento = await pintarCon({ ...ACCOUNT, closed: true });
    expect(datos(elemento)[2]).toBe('Cerrada');
    expect(elemento.textContent).toContain('Recibo de la luz');
    expect(elemento.querySelector('a[href="/cuentas/a1/editar"]')).toBeNull();
  });

  it('al pulsar un movimiento abre su ficha', async () => {
    const elemento = await pintarCon(ACCOUNT);
    elemento.querySelector<HTMLElement>('tbody tr')!.click();
    expect(abrirFicha).toHaveBeenCalledExactlyOnceWith({ titulo: 'Movimiento' }, MOVEMENT);
  });

  it('si la cuenta no existe lo dice una sola vez', async () => {
    const { fixture, elemento, peticionAccount, peticionMovements } = pintar();
    const error = { mensajes: ['No existe la cuenta.'] };
    peticionAccount.flush(error, { status: 404, statusText: 'Not Found' });
    peticionMovements.flush(error, { status: 404, statusText: 'Not Found' });
    await fixture.whenStable();
    expect(elemento.textContent?.match(/No existe la cuenta\./g)?.length).toBe(1);
    expect(elemento.querySelector('a[href="/cuentas"]')).not.toBeNull();
    expect(elemento.querySelector('mlt-movement-tabla')).toBeNull();
  });

  it('si solo fallan los movimientos, los datos de la cuenta se ven', async () => {
    const { fixture, elemento, peticionAccount, peticionMovements } = pintar();
    peticionAccount.flush(ACCOUNT);
    peticionMovements.flush(null, { status: 500, statusText: 'Error' });
    await fixture.whenStable();
    expect(datos(elemento)[0]).toBe('ES80 9999 0001 4500 0000 0001');
    expect(elemento.textContent).toContain('El servidor no ha podido atender la petición.');
  });
});
