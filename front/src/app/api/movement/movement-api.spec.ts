import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { MovementApi } from './movement-api';
import { Movement } from './movement.model';

const MOVEMENT: Movement = {
  id: 'm1',
  date: '2026-10-05T09:10:00Z',
  concept: 'Recibo de la luz',
  amount: -47.92,
  balance: 2648.13,
  merchant: null,
  reference: null,
  accountId: 'a1',
  cardId: null,
  terminalId: null,
  transferId: null,
};

describe('MovementApi', () => {
  let api: MovementApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    api = TestBed.inject(MovementApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('getMovements lee los movimientos de la cuenta, y otra vez si cambia', async () => {
    const accountId = signal('a1');
    const recurso = TestBed.runInInjectionContext(() => api.getMovements(accountId));
    TestBed.tick();
    http.expectOne({ method: 'GET', url: '/api/Movement?accountId=a1' }).flush([MOVEMENT]);
    await TestBed.inject(ApplicationRef).whenStable();
    expect(recurso.value()).toEqual([MOVEMENT]);

    accountId.set('a2');
    TestBed.tick();
    http.expectOne('/api/Movement?accountId=a2').flush([]);
    await TestBed.inject(ApplicationRef).whenStable();
    expect(recurso.value()).toEqual([]);
  });

  it('getMovement lee un movimiento', async () => {
    const recurso = TestBed.runInInjectionContext(() => api.getMovement(signal('m1')));
    TestBed.tick();
    http.expectOne({ method: 'GET', url: '/api/Movement/m1' }).flush(MOVEMENT);
    await TestBed.inject(ApplicationRef).whenStable();
    expect(recurso.value()).toEqual(MOVEMENT);
  });
});
