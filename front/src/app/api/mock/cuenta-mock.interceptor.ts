import {
  HttpErrorResponse,
  HttpInterceptorFn,
  HttpResponse,
} from '@angular/common/http';
import { delay, of, throwError } from 'rxjs';
import { CLIENTE_DEMO_ID } from '../api';
import { CuentaDetalle, CuentaResumen } from '../cuenta/cuenta-detalle.model';
import { CUENTAS_MOCK, CuentaMock } from './cuenta-mock.data';

// =============================================================
// Interceptor de demostración
// Sirve cuentas y movimientos mientras el back no tiene esos
// endpoints. Para volver al back real, poner USAR_MOCKS a false.
// =============================================================

export const USAR_MOCKS = true;

function aResumen(cuenta: CuentaMock): CuentaResumen {
  return {
    id: cuenta.id,
    alias: cuenta.alias,
    iban: cuenta.iban,
    saldo: cuenta.saldo,
    disponible: cuenta.disponible,
    cerrada: cuenta.cerrada,
    tarjetas: cuenta.tarjetas,
  };
}

function aDetalle(cuenta: CuentaMock): CuentaDetalle {
  return {
    id: cuenta.id,
    alias: cuenta.alias,
    iban: cuenta.iban,
    saldo: cuenta.saldo,
    disponible: cuenta.disponible,
    cerrada: cuenta.cerrada,
    tarjetas: cuenta.tarjetas,
    movimientos: cuenta.movimientos,
  };
}

export const cuentaMockInterceptor: HttpInterceptorFn = (peticion, siguiente) => {
  if (!USAR_MOCKS || peticion.method !== 'GET') {
    return siguiente(peticion);
  }

  const base = typeof window === 'undefined' ? 'http://localhost' : window.location.origin;
  const url = new URL(peticion.url, base);

  if (url.pathname === '/api/cuentas') {
    const clienteId = Number(url.searchParams.get('clienteId') ?? CLIENTE_DEMO_ID);
    const cuentas = CUENTAS_MOCK.filter(
      (cuenta) => cuenta.clienteId === clienteId,
    ).map(aResumen);

    return of(new HttpResponse({ status: 200, body: cuentas })).pipe(delay(250));
  }

  const coincidencia = /^\/api\/cuentas\/(\d+)$/.exec(url.pathname);

  if (coincidencia) {
    const id = Number(coincidencia[1]);
    const cuenta = CUENTAS_MOCK.find((elemento) => elemento.id === id);

    if (!cuenta) {
      return throwError(
        () =>
          new HttpErrorResponse({
            status: 404,
            statusText: 'Not Found',
            url: peticion.url,
            error: { mensaje: `La cuenta ${id} no existe` },
          }),
      );
    }

    return of(new HttpResponse({ status: 200, body: aDetalle(cuenta) })).pipe(
      delay(250),
    );
  }

  return siguiente(peticion);
};
