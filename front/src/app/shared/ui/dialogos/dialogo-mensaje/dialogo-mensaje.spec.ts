import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { DialogoMensajeService } from './dialogo-mensaje-service';

describe('DialogoMensaje', () => {
  it('enseña el título y el texto, y se puede cerrar desde código', async () => {
    const referencia = TestBed.inject(DialogoMensajeService).open(
      { titulo: 'Producto guardado' },
      'El producto se ha guardado.',
    );
    await TestBed.inject(ApplicationRef).whenStable();

    const ventana = document.querySelector('[role="dialog"]')!;
    expect(ventana.getAttribute('aria-label')).toBe('Producto guardado');
    expect(ventana.querySelector('h2')?.textContent).toBe('Producto guardado');
    expect(ventana.querySelector('p')?.textContent).toBe('El producto se ha guardado.');

    const cerrado = firstValueFrom(referencia.afterClosed());
    referencia.close();
    await cerrado;
    expect(document.querySelector('[role="dialog"]')).toBeNull();
  });
});
