import { CurrencyPipe } from '@angular/common';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { AccountApi } from './api/account/account-api';
import { App } from './app';
import { appConfig } from './app.config';
import { Recurso } from './shared/ui/componentes/recurso/recurso';

@Component({ template: '<p>Página de prueba</p>' })
class PaginaPrueba {}

@Component({ imports: [CurrencyPipe], template: '{{ 12345.6 | currency }}' })
class ImportePrueba {}

@Component({ imports: [Recurso], template: '<mlt-recurso [recurso]="recurso" />' })
class RecursoPrueba {
  readonly recurso = inject(AccountApi).getAccounts();
}

describe('App', () => {
  it('solo tiene el router-outlet', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const elemento = fixture.nativeElement as HTMLElement;
    expect(elemento.children.length).toBe(1);
    expect(elemento.querySelector('router-outlet')).not.toBeNull();
  });

  it('pinta la página de la ruta', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'prueba', component: PaginaPrueba }])],
    });
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/prueba');
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Página de prueba');
  });
});

describe('appConfig', () => {
  it('da formato a los importes en español y en euros', async () => {
    TestBed.configureTestingModule({ providers: appConfig.providers });
    const fixture = TestBed.createComponent(ImportePrueba);
    await fixture.whenStable();

    const texto = (fixture.nativeElement as HTMLElement).textContent?.replace(/\s/g, ' ').trim();
    expect(texto).toBe('12.345,60 €');
  });

  it('enseña en mlt-recurso los mensajes de error del servidor', async () => {
    TestBed.configureTestingModule({
      providers: [...appConfig.providers, provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(RecursoPrueba);
    TestBed.tick();
    TestBed.inject(HttpTestingController)
      .expectOne('/api/Account')
      .flush({ mensajes: ['Mensaje del servidor.'] }, { status: 404, statusText: 'Not Found' });
    await fixture.whenStable();

    const alerta = (fixture.nativeElement as HTMLElement).querySelector('[role="alert"]');
    expect(alerta?.textContent).toContain('Mensaje del servidor.');
  });
});
