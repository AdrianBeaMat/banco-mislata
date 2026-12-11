import { httpResource, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { MENSAJES_ERROR } from './mensajes-error';
import { Recurso } from './recurso';

@Component({ selector: 'mlt-ficha-prueba', template: '{{ recurso.datos() }}' })
class FichaPrueba {
  protected readonly recurso = inject(Recurso);
}

@Component({
  imports: [FichaPrueba, Recurso],
  template: `
    <mlt-recurso [recurso]="recurso">
      <mlt-ficha-prueba />
      @if (recurso.hasValue()) {
        <p class="valor">{{ recurso.value() }}</p>
      }
    </mlt-recurso>
  `,
})
class Prueba {
  readonly recurso = httpResource<string | null>(() => '/api/Dato');
}

describe('Recurso', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
  });

  // Con la petición sin contestar la página no llega a estar estable: se pinta con tick()
  function pintar() {
    const fixture = TestBed.createComponent(Prueba);
    TestBed.tick();
    const http = TestBed.inject(HttpTestingController);
    return { fixture, http, elemento: fixture.nativeElement as HTMLElement };
  }

  it('enseña la barra y, al llegar los datos, se los pasa a lo de dentro', async () => {
    const { fixture, http, elemento } = pintar();
    expect(elemento.querySelector('mat-progress-bar')).not.toBeNull();
    expect(elemento.querySelector('mlt-ficha-prueba')).toBeNull();

    http.expectOne('/api/Dato').flush('Hola');
    await fixture.whenStable();
    expect(elemento.querySelector('mat-progress-bar')).toBeNull();
    expect(elemento.querySelector('mlt-ficha-prueba')?.textContent).toBe('Hola');
    expect(elemento.querySelector('.valor')?.textContent).toBe('Hola');
  });

  it('al recargar mantiene los datos que había', async () => {
    const { fixture, http, elemento } = pintar();
    http.expectOne('/api/Dato').flush('Hola');
    await fixture.whenStable();

    fixture.componentInstance.recurso.reload();
    TestBed.tick();
    expect(elemento.querySelector('mat-progress-bar')).not.toBeNull();
    expect(elemento.querySelector('.valor')?.textContent).toBe('Hola');

    http.expectOne('/api/Dato').flush('Adiós');
    await fixture.whenStable();
    expect(elemento.querySelector('.valor')?.textContent).toBe('Adiós');
  });

  it('si falla enseña un mensaje general y deja reintentar', async () => {
    const { fixture, http, elemento } = pintar();
    http.expectOne('/api/Dato').flush(null, { status: 500, statusText: 'Error' });
    await fixture.whenStable();
    expect(elemento.textContent).toContain('No se han podido cargar los datos.');
    expect(elemento.querySelector('mlt-ficha-prueba')).toBeNull();

    elemento.querySelector('button')!.click();
    TestBed.tick();
    expect(elemento.querySelector('mat-progress-bar')).not.toBeNull();
    expect(elemento.querySelector('button')).toBeNull();

    http.expectOne('/api/Dato').flush('Hola');
    await fixture.whenStable();
    expect(elemento.querySelector('.valor')?.textContent).toBe('Hola');
  });

  it('enseña los mensajes del servidor con la función que da la app', async () => {
    TestBed.overrideProvider(MENSAJES_ERROR, {
      useValue: (error: { error: { mensajes: string[] } }) => error.error.mensajes,
    });
    const { fixture, http, elemento } = pintar();
    http
      .expectOne('/api/Dato')
      .flush({ mensajes: ['No existe el dato.'] }, { status: 404, statusText: 'No encontrado' });
    await fixture.whenStable();
    expect(elemento.querySelector('[role="alert"]')?.textContent).toContain('No existe el dato.');
  });
});
