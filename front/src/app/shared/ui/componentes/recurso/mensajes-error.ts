import { InjectionToken } from '@angular/core';

/**
 * La función que saca de un error los mensajes que se enseñan. shared/ui no conoce el formato de los
 * errores del servidor: la app da la suya en app.config.ts.
 */
export const MENSAJES_ERROR = new InjectionToken<(error: unknown) => string[]>('MENSAJES_ERROR', {
  providedIn: 'root',
  factory: () => () => ['No se han podido cargar los datos.'],
});
