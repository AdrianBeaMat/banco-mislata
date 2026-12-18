// =============================================================
// Modelos de cuenta
// Coinciden con los DTO del CuentaController del back.
// =============================================================

export interface TarjetaCuenta {
  id: number;
  numero: string;
  estado: string;
  limiteDiario: number;
  titular?: string;
  caducidad?: string;
}

export type TipoMovimiento = 'INGRESO' | 'GASTO';

export interface Movimiento {
  id: number;
  fecha: string;
  concepto: string;
  importe: number;
  saldoResultante: number;
  tipo: TipoMovimiento;
  tarjetaId?: number;
  comercio?: string;
  referencia?: string;
  destinatario?: string;
  ibanDestino?: string;
}

export interface CuentaResumen {
  id: number;
  alias: string;
  iban: string;
  saldo: number;
  disponible: number;
  cerrada: boolean;
  tarjetas: TarjetaCuenta[];
}

export interface CuentaDetalle extends CuentaResumen {
  movimientos: Movimiento[];
}
