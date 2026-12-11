export interface Account {
  id: string;
  iban: string;
  balance: number;
  closed: boolean;
  clientId: string;
}

export interface CreateAccount {
  iban: string;
  initialBalance: number;
}

export interface UpdateAccount {
  iban: string;
}
