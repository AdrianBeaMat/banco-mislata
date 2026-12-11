import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Account } from '../../../../api/account/account.model';
import { DialogoConfirmarService } from '../../../../shared/ui/dialogos/dialogo-confirmar/dialogo-confirmar-service';
import { DialogoMensajeService } from '../../../../shared/ui/dialogos/dialogo-mensaje/dialogo-mensaje-service';
import { AccountListado } from './account-listado';

const ABIERTA: Account = {
  id: 'a1',
  iban: 'ES8099990001450000000001',
  balance: 1500,
  closed: false,
  clientId: 'c1',
};
const CERRADA: Account = { ...ABIERTA, id: 'a2', iban: 'ES8899990001440000000003', closed: true };

describe('AccountListado', () => {
  const confirmar = vi.fn<DialogoConfirmarService['open']>();
  const avisar = vi.fn();

  beforeEach(() => {
    confirmar.mockReset();
    avisar.mockReset();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: DialogoConfirmarService, useValue: { open: confirmar } },
        { provide: DialogoMensajeService, useValue: { open: avisar } },
      ],
    });
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  async function pintar(accounts: Account[]) {
    const fixture = TestBed.createComponent(AccountListado);
    TestBed.tick();
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('/api/Account').flush(accounts);
    await fixture.whenStable();
    const elemento = fixture.nativeElement as HTMLElement;
    const fichas = () => elemento.querySelectorAll('mlt-account-ficha');
    const botonCerrar = () => elemento.querySelector<HTMLButtonElement>('mlt-account-ficha button');
    return { fixture, http, elemento, fichas, botonCerrar };
  }

  // Deja que sigan las promesas sin esperar a que la página esté estable: hay peticiones sin contestar
  async function seguir() {
    await new Promise((resolve) => setTimeout(resolve));
    TestBed.tick();
  }

  it('enseña todas las cuentas y el botón para crear otra', async () => {
    const { elemento, fichas } = await pintar([ABIERTA, CERRADA]);
    expect(fichas().length).toBe(2);
    expect(fichas()[1].textContent).toContain('Cuenta cerrada');
    expect(elemento.querySelector('a[href="/cuentas/nueva"]')?.textContent).toContain(
      'Nueva cuenta',
    );
  });

  it('avisa si no hay ninguna', async () => {
    const { elemento } = await pintar([]);
    expect(elemento.textContent).toContain('Todavía no hay ninguna cuenta.');
  });

  it('si falla la carga enseña el error', async () => {
    const fixture = TestBed.createComponent(AccountListado);
    TestBed.tick();
    TestBed.inject(HttpTestingController)
      .expectOne('/api/Account')
      .flush(null, { status: 500, statusText: 'Error' });
    await fixture.whenStable();
    const elemento = fixture.nativeElement as HTMLElement;
    expect(elemento.querySelector('[role="alert"]')?.textContent?.trim()).not.toBe('');
    expect(elemento.querySelector('mlt-account-ficha')).toBeNull();
  });

  it('cerrar avisa de que no se puede volver a abrir y, al cancelar, no hace nada', async () => {
    confirmar.mockResolvedValue(false);
    const { fixture, botonCerrar } = await pintar([ABIERTA]);
    botonCerrar()!.click();
    await fixture.whenStable();
    const [, texto] = confirmar.mock.calls[0];
    expect(texto).toContain('ES80 9999 0001 4500 0000 0001');
    expect(texto).toContain('No se puede volver a abrir.');
    expect(botonCerrar()!.disabled).toBe(false);
  });

  it('al aceptar cierra la cuenta una sola vez y recarga el listado', async () => {
    confirmar.mockResolvedValue(true);
    const { fixture, http, elemento, botonCerrar } = await pintar([ABIERTA]);
    botonCerrar()!.click();
    await seguir();
    expect(botonCerrar()!.disabled).toBe(true);

    const cerrada = { ...ABIERTA, closed: true };
    http.expectOne({ method: 'PUT', url: '/api/Account/a1/close' }).flush(cerrada);
    await seguir();
    expect(botonCerrar()!.disabled).toBe(true); // Hasta que llega el listado nuevo

    http.expectOne({ method: 'GET', url: '/api/Account' }).flush([cerrada]);
    await fixture.whenStable();
    expect(elemento.textContent).toContain('Cuenta cerrada');
    expect(botonCerrar()).toBeNull();
  });

  it('si no se puede cerrar enseña el mensaje del servidor', async () => {
    confirmar.mockResolvedValue(true);
    const { http, botonCerrar } = await pintar([ABIERTA]);
    botonCerrar()!.click();
    await seguir();
    http
      .expectOne('/api/Account/a1/close')
      .flush({ mensajes: ['No existe la cuenta.'] }, { status: 404, statusText: 'Not Found' });
    await seguir();
    expect(avisar).toHaveBeenCalledExactlyOnceWith(
      { titulo: 'No se ha podido cerrar la cuenta' },
      'No existe la cuenta.',
    );
    expect(botonCerrar()!.disabled).toBe(false);
  });
});
