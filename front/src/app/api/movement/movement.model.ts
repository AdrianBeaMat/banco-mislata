export interface Movement {
  id: string;
  /** ISO-8601 en UTC. */
  date: string;
  concept: string;
  /** Positivo en un ingreso y negativo en un cargo. */
  amount: number;
  /** El saldo que quedó en la cuenta después del movimiento. */
  balance: number;
  merchant: string | null;
  reference: string | null;
  accountId: string;
  cardId: string | null;
  terminalId: string | null;
  transferId: string | null;
}
