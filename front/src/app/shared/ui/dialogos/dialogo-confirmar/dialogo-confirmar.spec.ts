import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { DialogoConfirmarService } from './dialogo-confirmar-service';

describe('DialogoConfirmar', () => {
  async function abrir() {
    const respuesta = TestBed.inject(DialogoConfirmarService).open(
      { titulo: 'Borrar producto' },
      'No se podrá recuperar.',
    );
    await TestBed.inject(ApplicationRef).whenStable();
    const ventana = document.querySelector<HTMLElement>('[role="alertdialog"]')!;
    return { respuesta, ventana };
  }

  function pulsar(ventana: HTMLElement, texto: string) {
    const botones = [...ventana.querySelectorAll<HTMLElement>('button[boton]')];
    botones.find((boton) => boton.textContent?.trim() === texto)!.click();
  }

  it('da true al pulsar Aceptar', async () => {
    const { respuesta, ventana } = await abrir();
    expect(ventana.textContent).toContain('No se podrá recuperar.');
    pulsar(ventana, 'Aceptar');
    expect(await respuesta).toBe(true);
  });

  it('da false al pulsar Cancelar', async () => {
    const { respuesta, ventana } = await abrir();
    pulsar(ventana, 'Cancelar');
    expect(await respuesta).toBe(false);
  });

  it('da false al cerrar con la ×', async () => {
    const { respuesta, ventana } = await abrir();
    ventana.querySelector<HTMLElement>('button[aria-label="Cerrar"]')!.click();
    expect(await respuesta).toBe(false);
  });

  it('da false al cerrar con Escape', async () => {
    const { respuesta } = await abrir();
    document.body.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }),
    );
    expect(await respuesta).toBe(false);
  });

  it('da false al pulsar el fondo', async () => {
    const { respuesta } = await abrir();
    document.querySelector<HTMLElement>('.cdk-overlay-backdrop')!.click();
    expect(await respuesta).toBe(false);
  });
});
