import { HttpErrorResponse } from '@angular/common/http';

import { apiUrl, mensajesError } from './api';

describe('apiUrl', () => {
  it('une las partes detrás de la URL base', () => {
    expect(apiUrl('Account')).toBe('/api/Account');
    expect(apiUrl('Account', '7', 'close')).toBe('/api/Account/7/close');
  });

  it('codifica cada parte', () => {
    expect(apiUrl('Account', '../a b?c')).toBe('/api/Account/..%2Fa%20b%3Fc');
  });
});

describe('mensajesError', () => {
  const GENERAL = ['El servidor no ha podido atender la petición. Inténtalo más tarde.'];

  it('da los mensajes del servidor', () => {
    const mensajes = ['El número de cuenta es obligatorio.', 'El saldo inicial es obligatorio.'];
    expect(mensajesError(new HttpErrorResponse({ status: 400, error: { mensajes } }))).toEqual(
      mensajes,
    );
  });

  it('avisa de que no hay conexión', () => {
    const error = new HttpErrorResponse({ status: 0, error: new ProgressEvent('error') });
    expect(mensajesError(error)).toEqual([
      'No hay conexión con el servidor. Comprueba tu conexión e inténtalo de nuevo.',
    ]);
  });

  it('da un mensaje general si la respuesta tiene otro formato', () => {
    const cuerpos = [null, '', '<h1>Bad Gateway</h1>', {}, { mensajes: [] }, { mensajes: 'No' }];
    for (const error of cuerpos) {
      expect(mensajesError(new HttpErrorResponse({ status: 502, error }))).toEqual(GENERAL);
    }
  });

  it('da un mensaje general si el error no es de HTTP', () => {
    expect(mensajesError(new Error('Fallo'))).toEqual(GENERAL);
    expect(mensajesError(undefined)).toEqual(GENERAL);
  });
});
