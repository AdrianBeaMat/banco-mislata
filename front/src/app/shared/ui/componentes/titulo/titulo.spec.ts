import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Titulo } from './titulo';

@Component({
  imports: [Titulo],
  template: `
    <mlt-titulo tamanyo-xl titulo="Productos" icono="sell" descripcion="Lo que vendemos." />
    <mlt-titulo titulo="Ofertas" />
  `,
})
class Prueba {}

describe('Titulo', () => {
  async function pintar() {
    const fixture = TestBed.createComponent(Prueba);
    await fixture.whenStable();
    return (fixture.nativeElement as HTMLElement).querySelectorAll('mlt-titulo');
  }

  it('con tamanyo-xl es el h1 de la página, con su icono y su descripción', async () => {
    const [titulo] = await pintar();
    expect(titulo.classList).toContain('c-titulo--tamanyo-xl');
    expect(titulo.querySelector('h1')?.textContent).toBe('Productos');
    expect(titulo.querySelector('mat-icon')?.textContent).toBe('sell');
    expect(titulo.querySelector('p')?.textContent).toBe('Lo que vendemos.');
  });

  it('sin tamanyo-xl es un h2, y no pinta lo que no se le pasa', async () => {
    const [, titulo] = await pintar();
    expect(titulo.querySelector('h2')?.textContent).toBe('Ofertas');
    expect(titulo.querySelector('h1, mat-icon, p')).toBeNull();
  });
});
