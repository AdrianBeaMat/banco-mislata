import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { Account } from '../../../../api/account/account.model';
import { mensajesError } from '../../../../api/api';
import { MENSAJES_ERROR } from '../../../../shared/ui/componentes/recurso/mensajes-error';
import { Recurso } from '../../../../shared/ui/componentes/recurso/recurso';
import { AccountFormulario } from './account-formulario';

const ACCOUNT: Account = {
  id: 'a1',
  iban: 'ES8099990001450000000001',
  balance: 1500,
  closed: false,
  clientId: 'c1',
};

@Component({ template: '' })
class PaginaPrueba {}

// Deja que sigan las promesas de guardar(), que whenStable() no espera
const seguir = () => new Promise((resolve) => setTimeout(resolve));

describe('AccountFormulario', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [
            { path: 'cuentas', component: PaginaPrueba },
            { path: 'cuentas/nueva', component: AccountFormulario },
            { path: 'cuentas/:id', component: PaginaPrueba },
            { path: 'cuentas/:id/editar', component: AccountFormulario },
          ],
          withComponentInputBinding(),
        ),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: MENSAJES_ERROR, useValue: mensajesError },
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  async function abrir(url: string) {
    const { fixture } = await RouterTestingHarness.create(url);
    TestBed.tick();
    const elemento = fixture.nativeElement as HTMLElement;
    const campos = () => [...elemento.querySelectorAll('input')];
    const escribir = (posicion: number, texto: string) => {
      campos()[posicion].value = texto;
      campos()[posicion].dispatchEvent(new Event('input'));
    };
    const enviar = () =>
      elemento.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    const errores = () =>
      [...elemento.querySelectorAll('mat-error, [role="alert"] p')].map((e) => e.textContent);
    return { fixture, elemento, campos, escribir, enviar, errores };
  }

  describe('al crear', () => {
    it('pide el número y el saldo inicial, y no carga nada', async () => {
      const { elemento, campos } = await abrir('/cuentas/nueva');
      expect(elemento.querySelector('h1')?.textContent).toBe('Nueva cuenta');
      expect(campos().map((campo) => campo.value)).toEqual(['', '']);
    });

    it('no envía nada si falta algo o el saldo es negativo', async () => {
      const { fixture, escribir, enviar, errores } = await abrir('/cuentas/nueva');
      enviar();
      await fixture.whenStable();
      expect(errores()).toEqual([
        'El número de cuenta es obligatorio.',
        'El saldo inicial es obligatorio.',
      ]);

      escribir(0, ACCOUNT.iban);
      escribir(1, '-1');
      enviar();
      await fixture.whenStable();
      expect(errores()).toEqual(['El saldo inicial no puede ser negativo.']);
    });

    it('crea la cuenta una sola vez aunque se envíe dos, y vuelve al listado', async () => {
      const { fixture, elemento, escribir, enviar } = await abrir('/cuentas/nueva');
      escribir(0, ACCOUNT.iban);
      escribir(1, '0');
      enviar();
      enviar();
      TestBed.tick();
      expect(elemento.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled).toBe(
        true,
      );

      const peticion = http.expectOne({ method: 'POST', url: '/api/Account' });
      expect(peticion.request.body).toEqual({ iban: ACCOUNT.iban, initialBalance: 0 });
      peticion.flush(ACCOUNT);
      await seguir();
      await fixture.whenStable();
      expect(TestBed.inject(Router).url).toBe('/cuentas');
    });

    it('enseña los mensajes del servidor, conserva lo escrito y deja volver a enviar', async () => {
      const { fixture, campos, escribir, enviar, errores } = await abrir('/cuentas/nueva');
      escribir(0, 'ES00');
      escribir(1, '10.5');
      enviar();
      const mensaje = 'El número de cuenta debe ser un IBAN español: ES y 22 cifras.';
      http
        .expectOne('/api/Account')
        .flush({ mensajes: [mensaje] }, { status: 400, statusText: 'Bad Request' });
      await seguir();
      await fixture.whenStable();
      expect(errores()).toEqual([mensaje]);
      expect(campos().map((campo) => campo.value)).toEqual(['ES00', '10.5']);

      escribir(0, ACCOUNT.iban);
      enviar();
      TestBed.tick();
      expect(errores()).toEqual([]);
      http.expectOne('/api/Account').flush(ACCOUNT);
      await fixture.whenStable();
    });
  });

  describe('al editar', () => {
    async function editar(account: Account) {
      const pagina = await abrir('/cuentas/a1/editar');
      http.expectOne('/api/Account/a1').flush(account);
      await pagina.fixture.whenStable();
      return pagina;
    }

    it('solo deja cambiar el número, lo guarda y va al detalle', async () => {
      const { fixture, elemento, campos, escribir, enviar } = await editar(ACCOUNT);
      expect(elemento.querySelector('h1')?.textContent).toBe('Editar cuenta');
      expect(campos().map((campo) => campo.value)).toEqual(['ES80 9999 0001 4500 0000 0001']);

      escribir(0, 'ES9121000418450200051332');
      enviar();
      const peticion = http.expectOne({ method: 'PUT', url: '/api/Account/a1' });
      expect(peticion.request.body).toEqual({ iban: 'ES9121000418450200051332' });
      peticion.flush(ACCOUNT);
      await seguir();
      await fixture.whenStable();
      expect(TestBed.inject(Router).url).toBe('/cuentas/a1');
    });

    it('una recarga no pisa lo escrito', async () => {
      const { fixture, campos, escribir } = await editar(ACCOUNT);
      escribir(0, 'ES91');
      const recurso: Recurso = fixture.debugElement.query(By.directive(Recurso)).componentInstance;
      recurso.recurso().reload();
      TestBed.tick();
      http.expectOne('/api/Account/a1').flush({ ...ACCOUNT, balance: 20 });
      await fixture.whenStable();
      expect(campos()[0].value).toBe('ES91');
    });

    it('al pasar a otra cuenta carga la suya', async () => {
      const { fixture, campos, escribir } = await editar(ACCOUNT);
      escribir(0, 'ES91');
      await TestBed.inject(Router).navigateByUrl('/cuentas/a2/editar');
      TestBed.tick();
      http.expectOne('/api/Account/a2').flush({ ...ACCOUNT, id: 'a2', iban: 'ES109999' });
      await fixture.whenStable();
      expect(campos()[0].value).toBe('ES10 9999');
    });

    it('si la cuenta está cerrada no hay formulario, sino un aviso y un enlace', async () => {
      const { elemento, errores } = await editar({ ...ACCOUNT, closed: true });
      expect(elemento.querySelector('form')).toBeNull();
      expect(errores()).toEqual(['La cuenta está cerrada y no se puede editar.']);
      expect(elemento.querySelector('a[href="/cuentas"]')).not.toBeNull();
    });

    it('si la cuenta no existe enseña el mensaje y un enlace', async () => {
      const { fixture, elemento, errores } = await abrir('/cuentas/a1/editar');
      http
        .expectOne('/api/Account/a1')
        .flush({ mensajes: ['No existe la cuenta.'] }, { status: 404, statusText: 'Not Found' });
      await fixture.whenStable();
      expect(errores()).toEqual(['No existe la cuenta.']);
      expect(elemento.querySelector('form')).toBeNull();
      expect(elemento.querySelector('a[href="/cuentas"]')).not.toBeNull();
    });
  });
});
