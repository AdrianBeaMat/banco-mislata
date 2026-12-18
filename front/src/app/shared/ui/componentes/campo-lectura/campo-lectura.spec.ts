import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CampoLectura } from './campo-lectura';

registerLocaleData(localeEs);

describe('CampoLectura', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CampoLectura],
      providers: [{ provide: LOCALE_ID, useValue: 'es-ES' }],
    }).compileComponents();
  });

  it('muestra la etiqueta y el valor de texto', () => {
    const fixture = TestBed.createComponent(CampoLectura);
    fixture.componentRef.setInput('etiqueta', 'Estado');
    fixture.componentRef.setInput('valor', 'Abierta');
    fixture.detectChanges();

    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(texto).toContain('Estado');
    expect(texto).toContain('Abierta');
  });

  it('formatea el valor como moneda en euros cuando moneda es true', () => {
    const fixture = TestBed.createComponent(CampoLectura);
    fixture.componentRef.setInput('etiqueta', 'Saldo');
    fixture.componentRef.setInput('valor', 1000);
    fixture.componentRef.setInput('moneda', true);
    fixture.detectChanges();

    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(texto).toContain('Saldo');
    expect(texto).toContain('1.000,00\u00A0€');
  });
});
