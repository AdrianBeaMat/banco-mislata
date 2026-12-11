import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Boton, FuncionBoton, ImportanciaBoton } from './boton';

@Component({
  imports: [Boton],
  template: `
    <button boton type="button" class="g--margin-2">Guardar</button>
    <a boton href="/ayuda" [funcion]="funcion()" [importancia]="importancia()">Ayuda</a>
  `,
})
class Prueba {
  readonly funcion = signal<FuncionBoton>('peligrosa');
  readonly importancia = signal<ImportanciaBoton>('secundaria');
}

describe('Boton', () => {
  it('es normal y primario si no se dice otra cosa, y conserva las clases globales', async () => {
    const fixture = TestBed.createComponent(Prueba);
    await fixture.whenStable();

    const boton = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(boton.textContent).toBe('Guardar');
    expect([...boton.classList].sort()).toEqual([
      'c-boton',
      'c-boton--funcion-normal',
      'c-boton--importancia-primaria',
      'g--margin-2',
    ]);
  });

  it('cambia los modificadores con la función y la importancia', async () => {
    const fixture = TestBed.createComponent(Prueba);
    await fixture.whenStable();
    const enlace = (fixture.nativeElement as HTMLElement).querySelector('a')!;
    expect(enlace.className).toContain('c-boton--funcion-peligrosa');
    expect(enlace.className).toContain('c-boton--importancia-secundaria');

    fixture.componentInstance.funcion.set('alternativa');
    await fixture.whenStable();
    expect(enlace.className).toContain('c-boton--funcion-alternativa');
    expect(enlace.className).not.toContain('c-boton--funcion-peligrosa');
  });
});
