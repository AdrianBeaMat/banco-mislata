import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Cargando } from './cargando';

@Component({
  imports: [Cargando],
  template: `
    <mlt-cargando [cargando]="cargando" [error]="error">
      <p class="contenido">Contenido cargado</p>
    </mlt-cargando>
  `,
})
class CargandoHost {
  cargando = false;
  error: readonly string[] = [];
}

describe('Cargando', () => {
  function crear(): ReturnType<typeof TestBed.createComponent<CargandoHost>> {
    TestBed.configureTestingModule({ imports: [CargandoHost] });
    return TestBed.createComponent(CargandoHost);
  }

  it('muestra la barra de progreso mientras carga y oculta el contenido', () => {
    const fixture = crear();
    fixture.componentInstance.cargando = true;
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.querySelector('mat-progress-bar')).not.toBeNull();
    expect(elemento.textContent).not.toContain('Contenido cargado');
    expect(elemento.querySelector('mlt-mensajes')).toBeNull();
  });

  it('muestra los errores con mlt-mensajes y oculta el contenido', () => {
    const fixture = crear();
    fixture.componentInstance.error = ['No se pudo cargar', 'Inténtalo de nuevo'];
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.querySelector('mat-progress-bar')).toBeNull();
    expect(elemento.querySelector('mlt-mensajes')).not.toBeNull();
    expect(elemento.textContent).toContain('No se pudo cargar');
    expect(elemento.textContent).toContain('Inténtalo de nuevo');
    expect(elemento.textContent).not.toContain('Contenido cargado');
  });

  it('muestra el contenido proyectado al terminar', () => {
    const fixture = crear();
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.querySelector('mat-progress-bar')).toBeNull();
    expect(elemento.querySelector('mlt-mensajes')).toBeNull();
    expect(elemento.textContent).toContain('Contenido cargado');
  });
});
