import { TestBed } from '@angular/core/testing';

import { Mensajes } from './mensajes';

describe('Mensajes', () => {
  it('pinta un párrafo por mensaje dentro de la alerta que ya estaba', async () => {
    const fixture = TestBed.createComponent(Mensajes);
    fixture.componentRef.setInput('mensajes', []);
    await fixture.whenStable();
    const elemento = fixture.nativeElement as HTMLElement;
    expect(elemento.getAttribute('role')).toBe('alert');
    expect(elemento.children.length).toBe(0);

    fixture.componentRef.setInput('mensajes', ['Falta el nombre.', 'Falta el precio.']);
    await fixture.whenStable();
    const textos = [...elemento.querySelectorAll('p')].map((p) => p.textContent);
    expect(textos).toEqual(['Falta el nombre.', 'Falta el precio.']);
  });
});
