import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CuentaApi } from './cuenta-api';

describe('CuentaApi', () => {
  let api: CuentaApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    api = TestBed.inject(CuentaApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('pide las cuentas del cliente a /api/cuentas?clienteId=:id', async () => {
    const clienteId = signal(1);
    const recurso = TestBed.runInInjectionContext(() => api.cuentasCliente(clienteId));

    TestBed.tick();
    const peticion = http.expectOne('/api/cuentas?clienteId=1');
    expect(peticion.request.method).toBe('GET');

    peticion.flush([
      {
        id: 1,
        alias: 'Cuenta principal',
        iban: 'ES9412340000000000000001',
        saldo: 1000,
        disponible: 1000,
        cerrada: false,
        tarjetas: [],
      },
    ]);

    await TestBed.tick();
    expect(recurso.value()?.length).toBe(1);
    expect(recurso.value()?.[0].alias).toBe('Cuenta principal');
  });

  it('pide el detalle de la cuenta a /api/cuentas/:id', async () => {
    const id = signal<number | undefined>(1);
    const recurso = TestBed.runInInjectionContext(() => api.detalle(id));

    TestBed.tick();
    const peticion = http.expectOne('/api/cuentas/1');
    expect(peticion.request.method).toBe('GET');

    peticion.flush({
      id: 1,
      alias: 'Cuenta principal',
      iban: 'ES9412340000000000000001',
      saldo: 1000,
      disponible: 1000,
      cerrada: false,
      tarjetas: [],
      movimientos: [],
    });

    await TestBed.tick();
    expect(recurso.value()?.id).toBe(1);
  });
});
