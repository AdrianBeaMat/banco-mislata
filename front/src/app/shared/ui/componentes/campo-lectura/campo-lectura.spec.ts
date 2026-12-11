import { TestBed } from '@angular/core/testing';

import { CampoLectura } from './campo-lectura';

describe('CampoLectura', () => {
  async function pintar(valor: string | number | null) {
    const fixture = TestBed.createComponent(CampoLectura);
    fixture.componentRef.setInput('etiqueta', 'Unidades');
    fixture.componentRef.setInput('valor', valor);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('pinta la etiqueta y el valor, también si es 0', async () => {
    const elemento = await pintar(0);
    expect(elemento.querySelector('dt')?.textContent).toBe('Unidades');
    expect(elemento.querySelector('dd')?.textContent).toBe('0');
  });

  it('sin valor pinta una raya', async () => {
    expect((await pintar(null)).querySelector('dd')?.textContent).toBe('—');
    expect((await pintar('')).querySelector('dd')?.textContent).toBe('—');
  });
});
