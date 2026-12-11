import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { appConfig } from '../../../app.config';

// Con las rutas de toda la app, para probar también cómo se llega a estas. La primera vez se cargan las
// páginas enteras, que con todos los tests a la vez puede pasar de los 5 segundos que hay por defecto.
describe('rutas de las cuentas', { timeout: 30_000 }, () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...appConfig.providers, provideHttpClientTesting()],
    });
  });

  async function titulo(url: string) {
    const { fixture } = await RouterTestingHarness.create(url);
    TestBed.tick();
    return (fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent;
  }

  it('el inicio y las URL que no existen llevan al listado', async () => {
    expect(await titulo('/')).toBe('Cuentas');
    expect(TestBed.inject(Router).url).toBe('/cuentas');

    await TestBed.inject(Router).navigateByUrl('/no/existe');
    expect(TestBed.inject(Router).url).toBe('/cuentas');
  });

  it('/cuentas/nueva es el formulario y no el detalle de una cuenta', async () => {
    expect(await titulo('/cuentas/nueva')).toBe('Nueva cuenta');
  });

  it('/cuentas/:id es el detalle de esa cuenta', async () => {
    expect(await titulo('/cuentas/a1')).toBe('Detalle de la cuenta');
    TestBed.inject(HttpTestingController).expectOne('/api/Account/a1');
  });

  it('/cuentas/:id/editar es el formulario de esa cuenta', async () => {
    expect(await titulo('/cuentas/a1/editar')).toBe('Editar cuenta');
    TestBed.inject(HttpTestingController).expectOne('/api/Account/a1');
  });
});
