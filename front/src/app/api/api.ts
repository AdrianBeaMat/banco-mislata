import { HttpErrorResponse } from '@angular/common/http';

// =============================================================
// Común a toda la API
// =============================================================

export const API_BASE_URL = '/api';

// Cliente de la demostración hasta que exista la sesión (ADR-06 del back).
export const CLIENTE_DEMO_ID = 1;

export interface CuerpoError {
  mensaje?: string;
  mensajes?: string[];
}

/**
 * Monta una URL del API. Las partes se codifican y se separan con "/".
 * Ejemplo: apiUrl('cuentas', 1) -> /api/cuentas/1
 */
export function apiUrl(...partes: readonly (string | number)[]): string {
  const base = API_BASE_URL.replace(/\/+$/, '');
  const ruta = partes
    .map((parte) => encodeURIComponent(String(parte)))
    .join('/');

  return ruta ? `${base}/${ruta}` : base;
}

/**
 * Saca los mensajes de una respuesta de error del back para pintarlos
 * con mlt-mensajes. Si no hay cuerpo, devuelve un mensaje entendible.
 */
export function mensajesError(error: unknown): string[] {
  if (!(error instanceof HttpErrorResponse)) {
    return ['Ha ocurrido un error inesperado.'];
  }

  const cuerpo = error.error as CuerpoError | string | null;

  if (cuerpo && typeof cuerpo === 'object' && Array.isArray(cuerpo.mensajes)) {
    return cuerpo.mensajes;
  }

  if (cuerpo && typeof cuerpo === 'object' && typeof cuerpo.mensaje === 'string') {
    return [cuerpo.mensaje];
  }

  if (typeof cuerpo === 'string' && cuerpo.trim().length > 0) {
    return [cuerpo];
  }

  if (error.status === 0) {
    return ['No se ha podido conectar con el servidor. Comprueba que el back está arrancado.'];
  }

  return [`No se ha podido completar la petición (${error.status} ${error.statusText}).`];
}
