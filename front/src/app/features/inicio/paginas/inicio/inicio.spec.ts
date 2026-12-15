import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Inicio } from './inicio';

registerLocaleData(localeEs);

describe('Inicio', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inicio],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: LOCALE_ID, useValue: 'es-ES' },
      ],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('pide y muestra las cuentas y las tarjetas del cliente', async () => {
    const fixture = TestBed.createComponent(Inicio);
    fixture.detectChanges();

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
        tarjetas: [
          {
            id: 1,
            numero: '411111******1234',
            estado: 'ACTIVA',
            limiteDiario: 3000,
            titular: 'Ana García',
            caducidad: '12/28',
          },
        ],
      },
      {
        id: 2,
        alias: 'Cuenta de ahorro',
        iban: 'ES9412340000000000000002',
        saldo: 2500,
        disponible: 2450,
        cerrada: false,
        tarjetas: [
          {
            id: 3,
            numero: '411111******9012',
            estado: 'ACTIVA',
            limiteDiario: 3000,
            titular: 'Ana García',
            caducidad: '09/27',
          },
        ],
      },
    ]);

    await TestBed.tick();
    fixture.detectChanges();

    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(texto).toContain('Cuenta principal');
    expect(texto).toContain('Cuenta de ahorro');
    expect(texto).toContain('1 tarjeta');
    expect(texto).toContain('Tarjetas 2');
    expect(texto).toContain('4111 11** **** 1234');
    expect(texto).toContain('4111 11** **** 9012');
    expect(texto).toContain('3.500,00\u00A0€');
  });
});
