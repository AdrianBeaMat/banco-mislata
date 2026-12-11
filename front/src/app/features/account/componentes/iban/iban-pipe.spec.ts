import { formatearIban, IbanPipe } from './iban-pipe';

describe('formatearIban', () => {
  it('separa el número en grupos de cuatro', () => {
    expect(formatearIban('ES8099990001450000000001')).toBe('ES80 9999 0001 4500 0000 0001');
  });

  it('el último grupo puede ser más corto, y sin número no hay nada', () => {
    expect(formatearIban('ES80999')).toBe('ES80 999');
    expect(formatearIban('')).toBe('');
  });

  it('el pipe da lo mismo', () => {
    expect(new IbanPipe().transform('ES809999')).toBe('ES80 9999');
  });
});
