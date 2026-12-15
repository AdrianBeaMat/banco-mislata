import { HttpErrorResponse, HttpRequest, HttpResponse } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { CUENTAS_MOCK } from './cuenta-mock.data';
import { cuentaMockInterceptor } from './cuenta-mock.interceptor';

function siguiente(): never {
  throw new Error('La petición no debería llegar al back');
}

describe('cuentaMockInterceptor', () => {
  it('sirve las cuentas del cliente pedido', async () => {
    const evento = await firstValueFrom(
      cuentaMockInterceptor(
        new HttpRequest('GET', '/api/cuentas?clienteId=1'),
        siguiente,
      ),
    );

    expect(evento).toBeInstanceOf(HttpResponse);

    const cuerpo = (evento as HttpResponse<readonly unknown[]>).body ?? [];
    expect(cuerpo.length).toBe(CUENTAS_MOCK.length);
    expect(JSON.stringify(cuerpo)).toContain('Cuenta principal');
    // El listado no lleva movimientos.
    expect(JSON.stringify(cuerpo)).not.toContain('movimientos');
  });

  it('sirve el detalle con movimientos', async () => {
    const evento = await firstValueFrom(
      cuentaMockInterceptor(new HttpRequest('GET', '/api/cuentas/1'), siguiente),
    );

    const cuerpo = (evento as HttpResponse<Record<string, unknown>>).body ?? {};
    expect(cuerpo['id']).toBe(1);
    expect(Array.isArray(cuerpo['movimientos'])).toBe(true);
  });

  it('responde 404 si la cuenta no existe', async () => {
    const error = await firstValueFrom(
      cuentaMockInterceptor(new HttpRequest('GET', '/api/cuentas/999'), siguiente),
    ).then(
      () => null,
      (causa: unknown) => causa,
    );

    expect(error).toBeInstanceOf(HttpErrorResponse);
    expect((error as HttpErrorResponse).status).toBe(404);
    expect((error as HttpErrorResponse).error).toEqual({
      mensaje: 'La cuenta 999 no existe',
    });
  });

  it('deja pasar las peticiones que no son de cuentas', () => {
    expect(() =>
      cuentaMockInterceptor(
        new HttpRequest('GET', '/api/otra-cosa'),
        () => {
          throw new Error('pasó al back');
        },
      ).subscribe(),
    ).toThrow('pasó al back');
  });
});
