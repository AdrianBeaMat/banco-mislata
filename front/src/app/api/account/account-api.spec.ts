import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { mensajesError } from '../api';
import { AccountApi } from './account-api';
import { Account } from './account.model';

const ACCOUNT: Account = {
  id: 'a1',
  iban: 'ES8099990001450000000001',
  balance: 1500,
  closed: false,
  clientId: 'c1',
};

describe('AccountApi', () => {
  let api: AccountApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    api = TestBed.inject(AccountApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('getAccounts lee todas las cuentas', async () => {
    const recurso = TestBed.runInInjectionContext(() => api.getAccounts());
    TestBed.tick();
    http.expectOne({ method: 'GET', url: '/api/Account' }).flush([ACCOUNT]);
    await TestBed.inject(ApplicationRef).whenStable();
    expect(recurso.value()).toEqual([ACCOUNT]);
  });

  it('getAccount lee la cuenta del id, y otra vez si cambia', async () => {
    const id = signal<string | undefined>('a1');
    const recurso = TestBed.runInInjectionContext(() => api.getAccount(id));
    TestBed.tick();
    http.expectOne({ method: 'GET', url: '/api/Account/a1' }).flush(ACCOUNT);
    await TestBed.inject(ApplicationRef).whenStable();
    expect(recurso.value()).toEqual(ACCOUNT);

    id.set('a2');
    TestBed.tick();
    http.expectOne('/api/Account/a2').flush({ ...ACCOUNT, id: 'a2' });
    await TestBed.inject(ApplicationRef).whenStable();
    expect(recurso.value()?.id).toBe('a2');
  });

  it('getAccount no pide nada si no hay id', () => {
    const recurso = TestBed.runInInjectionContext(() => api.getAccount(signal(undefined)));
    TestBed.tick();
    http.expectNone(() => true);
    expect(recurso.status()).toBe('idle');
  });

  it('createAccount envía el número y el saldo inicial', async () => {
    const datos = { iban: ACCOUNT.iban, initialBalance: 1500 };
    const creada = api.createAccount(datos);
    const peticion = http.expectOne({ method: 'POST', url: '/api/Account' });
    expect(peticion.request.body).toEqual(datos);
    peticion.flush(ACCOUNT, { status: 201, statusText: 'Created' });
    expect(await creada).toEqual(ACCOUNT);
  });

  it('updateAccount envía el número', async () => {
    const cambiada = api.updateAccount('a1', { iban: ACCOUNT.iban });
    const peticion = http.expectOne({ method: 'PUT', url: '/api/Account/a1' });
    expect(peticion.request.body).toEqual({ iban: ACCOUNT.iban });
    peticion.flush(ACCOUNT);
    expect(await cambiada).toEqual(ACCOUNT);
  });

  it('closeAccount no envía datos', async () => {
    const cerrada = api.closeAccount('a1');
    const peticion = http.expectOne({ method: 'PUT', url: '/api/Account/a1/close' });
    expect(peticion.request.body).toBeNull();
    peticion.flush({ ...ACCOUNT, closed: true });
    expect((await cerrada).closed).toBe(true);
  });

  it('si una escritura falla, la promesa se rechaza con los mensajes del servidor', async () => {
    const cambiada = api.updateAccount('a1', { iban: ACCOUNT.iban });
    http
      .expectOne('/api/Account/a1')
      .flush({ mensajes: ['La cuenta está cerrada.'] }, { status: 409, statusText: 'Conflict' });
    const error = await cambiada.catch((e: unknown) => e);
    expect(mensajesError(error)).toEqual(['La cuenta está cerrada.']);
  });
});
