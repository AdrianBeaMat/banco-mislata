import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Movimiento, TarjetaCuenta } from '../../../../api/cuenta/cuenta.model';
import { DatosDialogoMovimiento, DialogoMovimiento } from './dialogo-movimiento';

registerLocaleData(localeEs);

describe('DialogoMovimiento', () => {
  const movimiento: Movimiento = {
    id: 1003,
    fecha: '2026-11-28T18:32:00',
    concepto: 'Compra en Mercadona',
    importe: -54.3,
    saldoResultante: 1095.7,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Mercadona',
    referencia: 'MER-1842',
  };

  const tarjeta: TarjetaCuenta = {
    id: 1,
    numero: '411111******1234',
    estado: 'ACTIVA',
    limiteDiario: 3000,
    titular: 'Ana García',
    caducidad: '12/28',
  };

  function crear(datos: DatosDialogoMovimiento): {
    fixture: ReturnType<typeof TestBed.createComponent<DialogoMovimiento>>;
    cerrar: ReturnType<typeof vi.fn>;
  } {
    const cerrar = vi.fn();
    const dialogRef = {
      close: cerrar,
    } as unknown as MatDialogRef<DialogoMovimiento>;

    TestBed.configureTestingModule({
      imports: [DialogoMovimiento],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: datos },
        { provide: MatDialogRef, useValue: dialogRef },
        { provide: LOCALE_ID, useValue: 'es-ES' },
      ],
    });

    const fixture = TestBed.createComponent(DialogoMovimiento);
    fixture.detectChanges();

    return { fixture, cerrar };
  }

  it('muestra los datos del movimiento', () => {
    const { fixture } = crear({ movimiento, tarjeta });

    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(texto).toContain('Detalle del movimiento');
    expect(texto).toContain('Compra en Mercadona');
    expect(texto).toContain('-54,30\u00A0€');
    expect(texto).toContain('28/11/2026 18:32');
    expect(texto).toContain('Gasto');
    expect(texto).toContain('1.095,70\u00A0€');
    expect(texto).toContain('411111******1234');
    expect(texto).toContain('Mercadona');
    expect(texto).toContain('MER-1842');
  });

  it('solo muestra los datos opcionales que existen', () => {
    const ingreso: Movimiento = {
      id: 1004,
      fecha: '2026-12-01T08:00:00',
      concepto: 'Nómina de diciembre',
      importe: 1800,
      saldoResultante: 997.62,
      tipo: 'INGRESO',
    };

    const { fixture } = crear({ movimiento: ingreso });

    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(texto).toContain('Nómina de diciembre');
    expect(texto).toContain('Ingreso');
    expect(texto).not.toContain('Comercio');
    expect(texto).not.toContain('Referencia');
  });

  it('cierra el diálogo al pulsar el botón Cerrar', () => {
    const { fixture, cerrar } = crear({ movimiento, tarjeta });

    const boton = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('button'),
    ).find((elemento) => elemento.textContent?.includes('Cerrar'));

    expect(boton).toBeDefined();
    boton?.click();

    expect(cerrar).toHaveBeenCalledTimes(1);
  });
});
