import { HttpErrorResponse } from '@angular/common/http';

export const API_BASE_URL = '/api';

/** La URL de un endpoint: apiUrl('Account', id, 'close') da /api/Account/<id>/close. */
export function apiUrl(...partes: string[]): string {
  return [API_BASE_URL, ...partes.map(encodeURIComponent)].join('/');
}

/** Los mensajes de un error de la API, listos para enseñar. Siempre hay al menos uno. */
export function mensajesError(error: unknown): string[] {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return ['No hay conexión con el servidor. Comprueba tu conexión e inténtalo de nuevo.'];
    }
    // El cuerpo es {"mensajes": [...]}, salvo si no contesta la API sino algo que hay en medio, como el proxy
    const mensajes: unknown = error.error?.mensajes;
    if (Array.isArray(mensajes) && mensajes.length > 0) {
      return mensajes.map(String);
    }
  }
  return ['El servidor no ha podido atender la petición. Inténtalo más tarde.'];
}
