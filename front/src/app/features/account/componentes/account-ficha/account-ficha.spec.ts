import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { DEFAULT_CURRENCY_CODE, LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Account } from '../../../../api/account/account.model';
import { AccountFicha } from './account-ficha';

registerLocaleData(localeEs);

const ACCOUNT: Account = {
  id: 'a1',
  iban: 'ES8099990001450000000001',
  balance: 12648.13,
  closed: false,
  clientId: 'c1',
};

describe('AccountFicha', () => {
  async function pintar(account: Account) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: LOCALE_ID, useValue: 'es-ES' },
        { provide: DEFAULT_CURRENCY_CODE, useValue: 'EUR' },
      ],
    });
    const fixture = TestBed.createComponent(AccountFicha);
    fixture.componentRef.setInput('account', account);
    await fixture.whenStable();
    return { fixture, elemento: fixture.nativeElement as HTMLElement };
  }

  const acciones = (elemento: HTMLElement) =>
    [...elemento.querySelectorAll('.c-boton')].map((boton) => boton.textContent?.trim());

  it('enseña el número en grupos de cuatro y el saldo', async () => {
    const { elemento } = await pintar(ACCOUNT);
    expect(elemento.querySelector('h2')?.textContent?.trim()).toBe('ES80 9999 0001 4500 0000 0001');
    expect(elemento.querySelector('dt')?.textContent).toBe('Saldo disponible');
    expect(elemento.querySelector('dd')?.textContent?.replace(/\s/g, ' ')).toBe('12.648,13 €');
    expect(elemento.textContent).not.toContain('Cuenta cerrada');
  });

  it('los botones dicen de qué cuenta son y llevan a sus páginas', async () => {
    const { elemento } = await pintar(ACCOUNT);
    expect(acciones(elemento)).toEqual(['Ver detalle', 'Editar', 'Cerrar']);

    const botones = [...elemento.querySelectorAll('.c-boton')];
    expect(botones.map((boton) => boton.getAttribute('aria-label'))).toEqual([
      'Ver detalle de la cuenta ES80 9999 0001 4500 0000 0001',
      'Editar la cuenta ES80 9999 0001 4500 0000 0001',
      'Cerrar la cuenta ES80 9999 0001 4500 0000 0001',
    ]);
    expect(botones.map((boton) => boton.getAttribute('href'))).toEqual([
      '/cuentas/a1',
      '/cuentas/a1/editar',
      null,
    ]);
  });

  it('avisa al pulsar «Cerrar», salvo si está ocupada', async () => {
    const { fixture, elemento } = await pintar(ACCOUNT);
    const pulsadas: Account[] = [];
    fixture.componentInstance.cerrarPulsado.subscribe((account) => pulsadas.push(account));

    elemento.querySelector('button')!.click();
    expect(pulsadas).toEqual([ACCOUNT]);

    fixture.componentRef.setInput('ocupada', true);
    await fixture.whenStable();
    elemento.querySelector('button')!.click();
    expect(pulsadas.length).toBe(1);
  });

  it('una cuenta cerrada lo dice y solo deja ver el detalle', async () => {
    const { elemento } = await pintar({ ...ACCOUNT, closed: true });
    expect(elemento.textContent).toContain('Cuenta cerrada');
    expect(acciones(elemento)).toEqual(['Ver detalle']);
  });
});
