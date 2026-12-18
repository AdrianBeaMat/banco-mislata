import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { LOCALE_ID, signal } from '@angular/core';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Columna } from '../columna/columna';
import { RegistroTabla, Tabla } from './tabla';

registerLocaleData(localeEs);

@Component({
  imports: [Tabla, Columna],
  template: `
    <mlt-tabla
      [datos]="datos"
      [pulsable]="pulsable()"
      (filaPulsada)="seleccionar($event)"
    >
      <mlt-columna campo="concepto" titulo="Concepto" destacada />
      <mlt-columna campo="fecha" titulo="Fecha" secundaria />
      <mlt-columna campo="saldo" titulo="Saldo" tipo="moneda" />
      <mlt-columna campo="importe" titulo="Importe" tipo="importe" numerico />
    </mlt-tabla>
  `,
})
class TablaHost {
  datos: readonly RegistroTabla[] = [
    {
      concepto: 'Transferencia',
      fecha: '15/12/2026',
      saldo: 1200,
      importe: 120,
    },
    {
      concepto: 'Compra',
      fecha: '14/12/2026',
      saldo: 1032.45,
      importe: -32.45,
    },
  ];
  readonly pulsable = signal(false);
  seleccionada: RegistroTabla | null = null;

  seleccionar(fila: RegistroTabla): void {
    this.seleccionada = fila;
  }
}

@Component({
  imports: [Tabla, Columna],
  template: `
    <mlt-tabla [datos]="[]">
      <mlt-columna campo="concepto" titulo="Concepto" />
    </mlt-tabla>
  `,
})
class TablaVaciaHost {}

describe('Tabla', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablaHost, TablaVaciaHost],
      providers: [{ provide: LOCALE_ID, useValue: 'es-ES' }],
    }).compileComponents();
  });

  it('pinta mat-card y mat-table con las columnas declaradas', () => {
    const fixture = TestBed.createComponent(TablaHost);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    const cabeceras = Array.from(elemento.querySelectorAll('th'));

    expect(elemento.querySelector('mat-card')).not.toBeNull();
    expect(elemento.querySelector('table[mat-table]')).not.toBeNull();
    expect(cabeceras.map((cabecera) => cabecera.textContent?.trim())).toEqual([
      'Concepto',
      'Fecha',
      'Saldo',
      'Importe',
    ]);
    expect(cabeceras.every((cabecera) => cabecera.getAttribute('scope') === 'col')).toBe(
      true,
    );
    expect(elemento.querySelectorAll('tbody tr').length).toBe(2);
  });

  it('aplica los flags visuales a las cabeceras y a las celdas', () => {
    const fixture = TestBed.createComponent(TablaHost);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    const cabeceras = Array.from(elemento.querySelectorAll('th'));
    const primeraFila = elemento.querySelector('tbody tr') as HTMLElement;
    const celdas = Array.from(primeraFila.querySelectorAll('td'));

    expect(cabeceras[3].classList.contains('c-tabla__cabecera--numerica')).toBe(
      true,
    );
    expect(celdas[0].classList.contains('c-tabla__celda--destacada')).toBe(true);
    expect(celdas[1].classList.contains('c-tabla__celda--secundaria')).toBe(true);
    expect(celdas[3].classList.contains('c-tabla__celda--numerica')).toBe(true);
  });

  it('formatea moneda e importes y resalta el signo de los importes', () => {
    const fixture = TestBed.createComponent(TablaHost);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    const filas = Array.from(elemento.querySelectorAll('tbody tr'));
    const importePositivo = filas[0].querySelector('.c-tabla__importe');
    const importeNegativo = filas[1].querySelector('.c-tabla__importe');

    expect(filas[0].textContent).toContain('1.200,00\u00A0€');
    expect(filas[0].textContent).toContain('120,00\u00A0€');
    expect(importePositivo?.classList.contains('c-tabla__importe--positivo')).toBe(
      true,
    );
    expect(importePositivo?.classList.contains('c-tabla__importe--negativo')).toBe(
      false,
    );
    expect(importeNegativo?.classList.contains('c-tabla__importe--negativo')).toBe(
      true,
    );
    expect(importeNegativo?.classList.contains('c-tabla__importe--positivo')).toBe(
      false,
    );
  });

  it('emite la fila pulsada con click y teclado solo si es pulsable', () => {
    const fixture = TestBed.createComponent(TablaHost);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    const fila = elemento.querySelector('tbody tr') as HTMLElement;

    expect(fila.getAttribute('tabindex')).toBeNull();

    fila.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.seleccionada).toBeNull();

    fixture.componentInstance.pulsable.set(true);
    fixture.detectChanges();

    expect(fila.getAttribute('tabindex')).toBe('0');
    expect(fila.classList.contains('c-tabla__fila--pulsable')).toBe(true);

    fila.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.seleccionada).toBe(
      fixture.componentInstance.datos[0],
    );

    fixture.componentInstance.seleccionada = null;
    fila.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(fixture.componentInstance.seleccionada).toBe(
      fixture.componentInstance.datos[0],
    );

    fixture.componentInstance.seleccionada = null;
    const espacio = new KeyboardEvent('keydown', {
      key: ' ',
      cancelable: true,
    });
    fila.dispatchEvent(espacio);
    fixture.detectChanges();
    expect(espacio.defaultPrevented).toBe(true);
    expect(fixture.componentInstance.seleccionada).toBe(
      fixture.componentInstance.datos[0],
    );
  });

  it('muestra un mensaje cuando no hay datos', () => {
    const fixture = TestBed.createComponent(TablaVaciaHost);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.textContent).toContain('No hay datos.');
  });
});
