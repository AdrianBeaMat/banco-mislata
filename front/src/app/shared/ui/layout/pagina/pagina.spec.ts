import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Pagina } from './pagina';

@Component({
  imports: [Pagina],
  template: `
    <mlt-pagina>
      <p class="contenido">Contenido de la página</p>
    </mlt-pagina>
  `,
})
class PaginaHost {}

describe('Pagina', () => {
  it('proyecta el contenido dentro del contenedor de página', () => {
    TestBed.configureTestingModule({ imports: [PaginaHost] });

    const fixture = TestBed.createComponent(PaginaHost);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.querySelector('mlt-pagina')).not.toBeNull();
    expect(elemento.textContent).toContain('Contenido de la página');
    expect(elemento.querySelector('mlt-titulo')).toBeNull();
  });
});
