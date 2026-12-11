import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Tarjeta } from './tarjeta';

@Component({
  imports: [Tarjeta],
  template: `
    <mlt-tarjeta titulo="Envío" icono="local_shipping"><p>Mañana</p></mlt-tarjeta>
    <mlt-tarjeta titulo="Notas" plegable [(plegada)]="plegada"><p>Frágil</p></mlt-tarjeta>
  `,
})
class Prueba {
  readonly plegada = signal(false);
}

describe('Tarjeta', () => {
  async function pintar() {
    const fixture = TestBed.createComponent(Prueba);
    await fixture.whenStable();
    const [fija, plegable] = (fixture.nativeElement as HTMLElement).querySelectorAll('mlt-tarjeta');
    return { fixture, fija, plegable };
  }

  it('pinta el título, el icono y el contenido, sin botón si no es plegable', async () => {
    const { fija } = await pintar();
    expect(fija.querySelector('h2')?.textContent).toContain('Envío');
    expect(fija.querySelector('mat-icon')?.textContent).toBe('local_shipping');
    expect(fija.querySelector('p')?.textContent).toBe('Mañana');
    expect(fija.querySelector('button')).toBeNull();
  });

  it('se pliega y se despliega con el botón del título', async () => {
    const { fixture, plegable } = await pintar();
    const boton = plegable.querySelector('button')!;
    expect(boton.getAttribute('aria-expanded')).toBe('true');

    boton.click();
    await fixture.whenStable();
    expect(boton.getAttribute('aria-expanded')).toBe('false');
    expect(plegable.querySelector('p')).toBeNull();
    expect(fixture.componentInstance.plegada()).toBe(true);

    boton.click();
    await fixture.whenStable();
    expect(plegable.querySelector('p')?.textContent).toBe('Frágil');
  });
});
