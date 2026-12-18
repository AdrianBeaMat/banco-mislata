import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Dialogo } from './dialogo';

@Component({
  imports: [Dialogo],
  template: `
    <mlt-dialogo titulo="Detalle del movimiento">
      <p class="contenido">Contenido del diálogo</p>
    </mlt-dialogo>
  `,
})
class DialogoHost {}

describe('Dialogo', () => {
  it('muestra el título, el botón de cerrar y el contenido proyectado', () => {
    TestBed.configureTestingModule({ imports: [DialogoHost] });

    const fixture = TestBed.createComponent(DialogoHost);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    const cerrar = elemento.querySelector(
      '.c-dialogo__cerrar',
    ) as HTMLButtonElement | null;

    expect(elemento.querySelector('.c-dialogo')).not.toBeNull();
    expect(elemento.querySelector('.c-dialogo__titulo')?.textContent).toContain(
      'Detalle del movimiento',
    );
    expect(cerrar).not.toBeNull();
    expect(cerrar?.hasAttribute('mat-dialog-close')).toBe(true);
    expect(cerrar?.getAttribute('aria-label')).toBe('Cerrar');
    expect(cerrar?.querySelector('mat-icon')?.textContent?.trim()).toBe('close');
    expect(elemento.textContent).toContain('Contenido del diálogo');
  });
});
