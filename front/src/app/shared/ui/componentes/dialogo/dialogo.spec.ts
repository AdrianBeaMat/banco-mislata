import { ApplicationRef, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';

import { Dialogo } from './dialogo';

@Component({
  imports: [Dialogo],
  template: '<mlt-dialogo titulo="Aviso"><p>Contenido</p></mlt-dialogo>',
})
class ContenidoPrueba {}

describe('Dialogo', () => {
  it('pinta el título y el contenido, y la × cierra el diálogo', async () => {
    const referencia = TestBed.inject(MatDialog).open(ContenidoPrueba);
    await TestBed.inject(ApplicationRef).whenStable();

    const dialogo = document.querySelector('mlt-dialogo')!;
    expect(dialogo.querySelector('h2')?.textContent).toBe('Aviso');
    expect(dialogo.querySelector('p')?.textContent).toBe('Contenido');

    const cerrado = firstValueFrom(referencia.afterClosed());
    dialogo.querySelector<HTMLElement>('button[aria-label="Cerrar"]')!.click();
    await cerrado;
    expect(document.querySelector('mlt-dialogo')).toBeNull();
  });
});
