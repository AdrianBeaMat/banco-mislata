import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Pagina } from './pagina';

@Component({ imports: [Pagina], template: '<mlt-pagina><p>Uno</p><p>Dos</p></mlt-pagina>' })
class Prueba {}

describe('Pagina', () => {
  it('coloca lo que lleva dentro', async () => {
    const fixture = TestBed.createComponent(Prueba);
    await fixture.whenStable();
    const pagina = (fixture.nativeElement as HTMLElement).querySelector('.l-pagina')!;
    expect([...pagina.children].map((hijo) => hijo.textContent)).toEqual(['Uno', 'Dos']);
  });
});
