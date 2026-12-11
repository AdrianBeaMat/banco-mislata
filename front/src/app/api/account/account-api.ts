import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { apiUrl } from '../api';
import { Account, CreateAccount, UpdateAccount } from './account.model';

// AccountController. Las lecturas son recursos, que se piden al crear la página. Las escrituras son promesas:
// si fallan, mensajesError() saca los mensajes del error.
@Injectable({ providedIn: 'root' })
export class AccountApi {
  private readonly http = inject(HttpClient);

  getAccounts() {
    return httpResource<Account[]>(() => apiUrl('Account'));
  }

  /** Mientras no hay id, como al crear una cuenta, no pide nada. */
  getAccount(id: Signal<string | undefined>) {
    return httpResource<Account>(() => {
      const accountId = id();
      return accountId ? apiUrl('Account', accountId) : undefined;
    });
  }

  createAccount(datos: CreateAccount): Promise<Account> {
    return firstValueFrom(this.http.post<Account>(apiUrl('Account'), datos));
  }

  updateAccount(id: string, datos: UpdateAccount): Promise<Account> {
    return firstValueFrom(this.http.put<Account>(apiUrl('Account', id), datos));
  }

  closeAccount(id: string): Promise<Account> {
    return firstValueFrom(this.http.put<Account>(apiUrl('Account', id, 'close'), null));
  }
}
