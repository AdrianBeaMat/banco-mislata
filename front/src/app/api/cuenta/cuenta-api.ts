import { httpResource, HttpResourceRef } from '@angular/common/http';
import { Injectable, Signal } from '@angular/core';
import { apiUrl } from '../api';
import { CuentaDetalle, CuentaResumen } from './cuenta-detalle.model';

// =============================================================
// Servicio del CuentaController
// =============================================================

@Injectable({ providedIn: 'root' })
export class CuentaApi {
  /**
   * Recurso con las cuentas de un cliente. La llamada se hace en un
   * field initializer del componente para que haya contexto de inyección.
   */
  cuentasCliente(
    clienteId: Signal<number>,
  ): HttpResourceRef<CuentaResumen[] | undefined> {
    return httpResource<CuentaResumen[]>(
      () => `${apiUrl('cuentas')}?clienteId=${clienteId()}`,
    );
  }

  /**
   * Recurso del detalle de una cuenta. La llamada se hace en un
   * field initializer del componente para que haya contexto de inyección.
   */
  detalle(id: Signal<number | undefined>): HttpResourceRef<CuentaDetalle | undefined> {
    return httpResource<CuentaDetalle>(() => {
      const valor = id();
      return valor === undefined ? undefined : apiUrl('cuentas', valor);
    });
  }
}
