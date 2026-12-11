import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { disabled, form, FormField, min, required, submit } from '@angular/forms/signals';

import { CampoEdicion } from './campo-edicion';

@Component({
  // FormField no hace falta para usar el campo, pero una página puede tenerlo importado
  imports: [CampoEdicion, FormField],
  template: `
    <mlt-campo-edicion [formField]="formulario.nombre" etiqueta="Nombre" ayuda="Como en la caja." />
    <mlt-campo-edicion [formField]="formulario.precio" etiqueta="Precio" tipo="number" />
  `,
})
class Prueba {
  readonly bloqueado = signal(false);
  readonly modelo = signal({ nombre: 'Lápiz', precio: null as number | null });
  readonly formulario = form(this.modelo, (ruta) => {
    required(ruta.nombre, { message: 'El nombre es obligatorio.' });
    disabled(ruta.nombre, { when: () => this.bloqueado() });
    required(ruta.precio, { message: 'El precio es obligatorio.' });
    min(ruta.precio, 0, { message: 'El precio no puede ser negativo.' });
  });
}

describe('CampoEdicion', () => {
  async function pintar() {
    const fixture = TestBed.createComponent(Prueba);
    await fixture.whenStable();
    const elemento = fixture.nativeElement as HTMLElement;
    const [nombre, precio] = elemento.querySelectorAll('mlt-campo-edicion');
    return { fixture, prueba: fixture.componentInstance, nombre, precio };
  }

  function escribir(campo: Element, texto: string) {
    const input = campo.querySelector('input')!;
    input.value = texto;
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new Event('blur'));
  }

  const errores = (campo: Element) =>
    [...campo.querySelectorAll('mat-error')].map((error) => error.textContent);

  it('une la etiqueta con el campo y enseña el valor y la ayuda', async () => {
    const { nombre } = await pintar();
    const input = nombre.querySelector('input')!;
    expect(input.labels?.[0].textContent).toContain('Nombre');
    expect(input.value).toBe('Lápiz');
    expect(nombre.querySelector('mat-hint')?.textContent).toBe('Como en la caja.');
  });

  it('lleva al modelo lo que se escribe, como texto o como número', async () => {
    const { prueba, nombre, precio } = await pintar();
    escribir(nombre, 'Goma');
    escribir(precio, '12.5');
    expect(prueba.modelo()).toEqual({ nombre: 'Goma', precio: 12.5 });

    escribir(precio, '');
    expect(prueba.modelo().precio).toBeNull();
  });

  it('enseña los errores al salir del campo, no antes', async () => {
    const { fixture, nombre, precio } = await pintar();
    expect(errores(precio)).toEqual([]);

    escribir(nombre, '');
    escribir(precio, '-1');
    await fixture.whenStable();
    expect(errores(nombre)).toEqual(['El nombre es obligatorio.']);
    expect(errores(precio)).toEqual(['El precio no puede ser negativo.']);
  });

  it('enseña los errores al enviar el formulario aunque no se haya tocado', async () => {
    const { fixture, prueba, precio } = await pintar();
    await submit(prueba.formulario, async () => undefined);
    await fixture.whenStable();
    expect(errores(precio)).toEqual(['El precio es obligatorio.']);
  });

  it('se desactiva con la regla del formulario', async () => {
    const { fixture, prueba, nombre } = await pintar();
    prueba.bloqueado.set(true);
    await fixture.whenStable();
    expect(nombre.querySelector('input')?.disabled).toBe(true);
  });
});
