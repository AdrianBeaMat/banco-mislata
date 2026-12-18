import { HttpErrorResponse } from '@angular/common/http';
import { apiUrl, mensajesError } from './api';

describe('apiUrl', () => {
  it('monta la ruta con la base y las partes indicadas', () => {
    expect(apiUrl('cuentas', 1)).toBe('/api/cuentas/1');
    expect(apiUrl('cuentas')).toBe('/api/cuentas');
    expect(apiUrl()).toBe('/api');
  });

  it('codifica cada parte de la ruta', () => {
    expect(apiUrl('cuentas', 'a b/c?d')).toBe('/api/cuentas/a%20b%2Fc%3Fd');
  });
});

describe('mensajesError', () => {
  it('devuelve los mensajes cuando el cuerpo trae mensajes', () => {
    const error = new HttpErrorResponse({
      error: { mensajes: ['La cuenta está cerrada.', 'No se puede operar.'] },
      status: 400,
      statusText: 'Bad Request',
    });

    expect(mensajesError(error)).toEqual([
      'La cuenta está cerrada.',
      'No se puede operar.',
    ]);
  });

  it('devuelve el mensaje cuando el cuerpo trae mensaje', () => {
    const error = new HttpErrorResponse({
      error: { mensaje: 'La cuenta está cerrada.' },
      status: 400,
      statusText: 'Bad Request',
    });

    expect(mensajesError(error)).toEqual(['La cuenta está cerrada.']);
  });

  it('devuelve un mensaje entendible cuando no hay cuerpo', () => {
    const error = new HttpErrorResponse({
      error: null,
      status: 500,
      statusText: 'Internal Server Error',
    });

    expect(mensajesError(error)).toEqual([
      'No se ha podido completar la petición (500 Internal Server Error).',
    ]);
  });

  it('devuelve un mensaje de conexión cuando no hay respuesta del servidor', () => {
    const error = new HttpErrorResponse({
      error: null,
      status: 0,
      statusText: 'Unknown Error',
    });

    expect(mensajesError(error)).toEqual([
      'No se ha podido conectar con el servidor. Comprueba que el back está arrancado.',
    ]);
  });
});
