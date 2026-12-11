import { Pipe, PipeTransform } from '@angular/core';

/** El número de cuenta en grupos de cuatro, como se lee: ES80 9999 0001 4500 0000 0001. */
export function formatearIban(iban: string): string {
  return iban.match(/.{1,4}/g)?.join(' ') ?? '';
}

// formatearIban() para las plantillas: {{ account.iban | iban }}
@Pipe({ name: 'iban' })
export class IbanPipe implements PipeTransform {
  transform(iban: string): string {
    return formatearIban(iban);
  }
}
