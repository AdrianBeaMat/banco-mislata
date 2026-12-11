import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Cargando } from './cargando';

@Component({
  imports: [Cargando],
  template: `
    <mlt-cargando
      [cargando]="cargando()"
      [recargando]="recargando()"
      [errores]="errores()"
      reintentable
      (reintentar)="reintentos.set(reintentos() + 1)"
    >
      <p class="contenido">Listo</p>
    </mlt-cargando>
  `,
})
class Prueba {
  readonly cargando = signal(false);
  readonly recargando = signal(false);
  readonly errores = signal<string[]>([]);
  readonly reintentos = signal(0);
}

describe('Cargando', () => {
  async function pintar(preparar: (prueba: Prueba) => void) {
    const fixture = TestBed.createComponent(Prueba);
    const prueba = fixture.componentInstance;
    preparar(prueba);
    await fixture.whenStable();
    const elemento = fixture.nativeElement as HTMLElement;
    const barra = elemento.querySelector('mat-progress-bar');
    const contenido = elemento.querySelector('.contenido');
    return { prueba, elemento, barra, contenido };
  }

  it('mientras carga solo está la barra', async () => {
    const { barra, contenido } = await pintar((prueba) => prueba.cargando.set(true));
    expect(barra).not.toBeNull();
    expect(contenido).toBeNull();
  });

  it('al terminar solo está el contenido', async () => {
    const { barra, contenido } = await pintar(() => undefined);
    expect(barra).toBeNull();
    expect(contenido).not.toBeNull();
  });

  it('al recargar están la barra y el contenido', async () => {
    const { barra, contenido } = await pintar((prueba) => prueba.recargando.set(true));
    expect(barra).not.toBeNull();
    expect(contenido).not.toBeNull();
  });

  it('si falla enseña los errores en lugar del contenido y deja reintentar', async () => {
    const { prueba, elemento, contenido } = await pintar((p) => p.errores.set(['Sin conexión.']));
    expect(contenido).toBeNull();
    expect(elemento.querySelector('[role="alert"]')?.textContent).toContain('Sin conexión.');

    elemento.querySelector('button')!.click();
    expect(prueba.reintentos()).toBe(1);
  });
});
