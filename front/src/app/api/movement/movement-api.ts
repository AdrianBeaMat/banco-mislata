import { httpResource } from '@angular/common/http';
import { Injectable, Signal } from '@angular/core';

import { apiUrl } from '../api';
import { Movement } from './movement.model';

// MovementController
@Injectable({ providedIn: 'root' })
export class MovementApi {
  /** Los movimientos de una cuenta, del más reciente al más antiguo. */
  getMovements(accountId: Signal<string>) {
    return httpResource<Movement[]>(() => ({
      url: apiUrl('Movement'),
      params: { accountId: accountId() },
    }));
  }

  getMovement(id: Signal<string>) {
    return httpResource<Movement>(() => apiUrl('Movement', id()));
  }
}
