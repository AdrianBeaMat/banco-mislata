import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CuentaResumen } from '../../../../api/cuenta/cuenta.model';
import { CuentaBancariaFicha } from './cuenta-bancaria-ficha';

registerLocaleData(localeEs);

describe('CuentaBancariaFicha', () => {
  const cuenta: CuentaResumen = {
    id: 1,
    alias: 'Cuenta principal',
    iban: 'ES9412340000000000000001',
    saldo: 1000,
    disponible: 950.5,
    cerrada: false,
    tarjetas: [
      {
        id: 1,
        numero: '411111******1234',
        estado: 'ACTIVA',
        limiteDiario: 3000,
      },
    ],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CuentaBancariaFicha],
      providers: [{ provide: LOCALE_ID, useValue: 'es-ES' }],
    }).compileComponents();
  });

  it('muestra el alias, el IBAN, el disponible, el estado y las tarjetas', () => {
    const fixture = TestBed.createComponent(CuentaBancariaFicha);
    fixture.componentRef.setInput('cuenta', cuenta);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    const texto = elemento.textContent ?? '';

    expect(texto).toContain('Cuenta principal');
    expect(texto).toContain('ES9412340000000000000001');
    expect(texto).not.toContain('Saldo');
    expect(texto).toContain('Disponible');
    expect(texto).toContain('950,50\u00A0€');
    expect(texto).not.toContain('1.000,00\u00A0€');
    expect(texto).toContain('Abierta');
    expect(texto).toContain('1 tarjeta');
    expect(
      elemento.querySelector('.c-cuenta-ficha__ver mat-icon')?.textContent?.trim(),
    ).toBe('arrow_forward');
  });

  it('muestra Cerrada y el plural de tarjetas cuando corresponde', () => {
    const fixture = TestBed.createComponent(CuentaBancariaFicha);
    fixture.componentRef.setInput('cuenta', {
      ...cuenta,
      tarjetas: [],
      cerrada: true,
    });
    fixture.detectChanges();

    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(texto).toContain('Cerrada');
    expect(texto).toContain('0 tarjetas');
  });
});
