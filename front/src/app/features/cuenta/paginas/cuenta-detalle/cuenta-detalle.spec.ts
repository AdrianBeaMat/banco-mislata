import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DialogoMovimientoService } from '../../dialogos/dialogo-movimiento/dialogo-movimiento.service';
import { CuentaDetalle } from './cuenta-detalle';

registerLocaleData(localeEs);

describe('CuentaDetalle', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CuentaDetalle],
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

  it('pide el detalle y muestra los movimientos', async () => {
    const fixture = TestBed.createComponent(CuentaDetalle);
    fixture.componentRef.setInput('id', '1');
    fixture.detectChanges();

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
      movimientos: [
        {
          id: 1006,
          fecha: '2026-12-15T18:10:00',
          concepto: 'Compra en Mercadona',
          importe: -32.45,
          saldoResultante: 1000,
          tipo: 'GASTO',
          tarjetaId: 1,
          comercio: 'Mercadona',
        },
        {
          id: 1005,
          fecha: '2026-12-14T12:00:00',
          concepto: 'Transferencia recibida',
          importe: 120,
          saldoResultante: 1032.45,
          tipo: 'INGRESO',
        },
        {
          id: 1004,
          fecha: '2026-12-13T10:00:00',
          concepto: 'Movimiento cuatro',
          importe: -10,
          saldoResultante: 912.45,
          tipo: 'GASTO',
        },
        {
          id: 1003,
          fecha: '2026-12-12T10:00:00',
          concepto: 'Movimiento tres',
          importe: -10,
          saldoResultante: 922.45,
          tipo: 'GASTO',
        },
        {
          id: 1002,
          fecha: '2026-12-11T10:00:00',
          concepto: 'Movimiento dos',
          importe: -10,
          saldoResultante: 932.45,
          tipo: 'GASTO',
        },
        {
          id: 1001,
          fecha: '2026-12-10T10:00:00',
          concepto: 'Movimiento uno',
          importe: -10,
          saldoResultante: 942.45,
          tipo: 'GASTO',
        },
      ],
    });

    await TestBed.tick();
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.textContent).toContain('Cuenta principal');
    expect(elemento.textContent).toContain('Compra en Mercadona');
    expect(elemento.textContent).toContain('Ver más');
    expect(elemento.textContent).toContain('1.000,00\u00A0€');

    // Con 6 movimientos se ven 5: "Ver más" los despliega todos.
    const verMas = Array.from(elemento.querySelectorAll('button')).find(
      (boton) => boton.textContent?.includes('Ver más'),
    );
    expect(verMas).toBeDefined();

    verMas?.click();
    fixture.detectChanges();

    expect(elemento.textContent).toContain('Ver menos');
    expect(elemento.textContent).toContain('Movimiento uno');
    expect(elemento.querySelectorAll('tr[mat-row]').length).toBe(6);

    // Al pulsar un movimiento se abre el diálogo de detalle.
    const servicio = TestBed.inject(DialogoMovimientoService);
    const espia = vi.spyOn(servicio, 'abrir');

    const fila = elemento.querySelector('tr[mat-row]') as HTMLElement;
    fila.click();
    fixture.detectChanges();

    expect(espia).toHaveBeenCalledTimes(1);

    const llamada = espia.mock.calls[0];
    expect(llamada[0].concepto).toBe('Compra en Mercadona');
    expect(llamada[1]?.numero).toBe('411111******1234');

    // Tras "Ver menos" vuelven a verse 5.
    const verMenos = Array.from(elemento.querySelectorAll('button')).find(
      (boton) => boton.textContent?.includes('Ver menos'),
    );
    verMenos?.click();
    fixture.detectChanges();

    expect(elemento.querySelectorAll('tr[mat-row]').length).toBe(5);
  });

  it('avisa si el identificador no es válido', async () => {
    const fixture = TestBed.createComponent(CuentaDetalle);
    fixture.componentRef.setInput('id', 'abc');
    fixture.detectChanges();

    await TestBed.tick();
    fixture.detectChanges();

    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(texto).toContain('El identificador de la cuenta no es válido.');
  });
});
