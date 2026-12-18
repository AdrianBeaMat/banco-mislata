import { httpResource, provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Recurso } from './recurso';

interface Dato {
  readonly nombre: string;
}

@Component({
  imports: [Recurso],
  template: `
    <mlt-recurso [recurso]="recurso" [error]="error">
      <ng-template let-dato>
        <p class="contenido">{{ dato.nombre }}</p>
      </ng-template>
    </mlt-recurso>
  `,
})
class RecursoHost {
  readonly recurso = httpResource<Dato>(() => '/api/dato');
  error: readonly string[] = [];
}

@Component({
  imports: [Recurso],
  template: `
    <mlt-recurso [recurso]="recurso">
      <p class="contenido">Contenido proyectado</p>
    </mlt-recurso>
  `,
})
class RecursoContenidoHost {
  readonly recurso = httpResource<Dato>(() => '/api/dato');
}

describe('Recurso', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecursoHost, RecursoContenidoHost],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('muestra la barra de progreso mientras carga y oculta el contenido', async () => {
    const fixture = TestBed.createComponent(RecursoHost);
    fixture.detectChanges();
    TestBed.tick();

    const peticion = http.expectOne('/api/dato');
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.querySelector('mat-progress-bar')).not.toBeNull();
    expect(elemento.textContent).not.toContain('Dato cargado');

    peticion.flush({ nombre: 'Dato cargado' });
    await TestBed.tick();
  });

  it('entrega los datos al contenido cuando la petición termina', async () => {
    const fixture = TestBed.createComponent(RecursoHost);
    fixture.detectChanges();
    TestBed.tick();

    http.expectOne('/api/dato').flush({ nombre: 'Dato cargado' });
    await TestBed.tick();
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.querySelector('mat-progress-bar')).toBeNull();
    expect(elemento.querySelector('mlt-mensajes')).toBeNull();
    expect(elemento.textContent).toContain('Dato cargado');
  });

  it('muestra los mensajes de error recibidos y oculta el contenido', async () => {
    const fixture = TestBed.createComponent(RecursoHost);
    fixture.componentInstance.error = ['No se pudo cargar'];
    fixture.detectChanges();
    TestBed.tick();

    http
      .expectOne('/api/dato')
      .flush(
        { mensaje: 'Fallo' },
        { status: 500, statusText: 'Error interno' },
      );
    await TestBed.tick();
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.querySelector('mlt-mensajes')).not.toBeNull();
    expect(elemento.textContent).toContain('No se pudo cargar');
    expect(elemento.textContent).not.toContain('Dato cargado');
  });

  it('muestra un mensaje por defecto si el recurso falla sin mensajes', async () => {
    const fixture = TestBed.createComponent(RecursoHost);
    fixture.detectChanges();
    TestBed.tick();

    http
      .expectOne('/api/dato')
      .flush(
        { mensaje: 'Fallo' },
        { status: 500, statusText: 'Error interno' },
      );
    await TestBed.tick();
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.textContent).toContain('No se ha podido cargar.');
  });

  it('proyecta contenido normal cuando no recibe una plantilla', async () => {
    const fixture = TestBed.createComponent(RecursoContenidoHost);
    fixture.detectChanges();
    TestBed.tick();

    http.expectOne('/api/dato').flush({ nombre: 'Dato cargado' });
    await TestBed.tick();
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.textContent).toContain('Contenido proyectado');
  });
});
