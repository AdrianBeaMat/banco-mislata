import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { LayoutFormulario } from './layout-formulario';

@Component({
  imports: [LayoutFormulario],
  template: `
    <mlt-layout-formulario>
      <button acciones type="submit">Guardar</button>
      <input name="nombre" />
    </mlt-layout-formulario>
  `,
})
class Prueba {}

describe('LayoutFormulario', () => {
  it('separa los campos de las acciones', async () => {
    const fixture = TestBed.createComponent(Prueba);
    await fixture.whenStable();
    const elemento = fixture.nativeElement as HTMLElement;
    const campos = elemento.querySelector('.l-formulario__area-campos')!;
    const acciones = elemento.querySelector('.l-formulario__area-acciones')!;
    expect(campos.querySelector('input')).not.toBeNull();
    expect(campos.querySelector('button')).toBeNull();
    expect(acciones.querySelector('button')?.textContent).toBe('Guardar');
  });
});
