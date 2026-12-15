import { CLIENTE_DEMO_ID } from '../api';
import {
  CuentaDetalle,
  Movimiento,
  TarjetaCuenta,
  TipoMovimiento,
} from '../cuenta/cuenta-detalle.model';

// =============================================================
// Datos de demostración del front
// Se sirven con cuenta-mock.interceptor.ts mientras el back no
// tenga los endpoints de listado y movimientos.
// =============================================================

export interface CuentaMock extends CuentaDetalle {
  clienteId: number;
}

interface MovimientoSemilla {
  fecha: string;
  concepto: string;
  importe: number;
  tipo: TipoMovimiento;
  tarjetaId?: number;
  comercio?: string;
  referencia?: string;
  destinatario?: string;
  ibanDestino?: string;
}

function redondear(valor: number): number {
  return Math.round(valor * 100) / 100;
}

function fecha(diasAtras: number, hora: string): string {
  const base = new Date(2026, 11, 15);
  base.setDate(base.getDate() - diasAtras);

  const anio = base.getFullYear();
  const mes = String(base.getMonth() + 1).padStart(2, '0');
  const dia = String(base.getDate()).padStart(2, '0');

  return `${anio}-${mes}-${dia}T${hora}:00`;
}

/**
 * Construye los movimientos de más reciente a más antiguo con saldos
 * coherentes: el último movimiento deja el saldo final de la cuenta.
 */
function construirMovimientos(
  cuentaId: number,
  saldoFinal: number,
  semillas: readonly MovimientoSemilla[],
): Movimiento[] {
  const suma = semillas.reduce((total, semilla) => total + semilla.importe, 0);
  let saldo = saldoFinal - suma;

  return semillas
    .map((semilla, indice) => {
      saldo += semilla.importe;

      return {
        id: cuentaId * 1000 + indice + 1,
        fecha: semilla.fecha,
        concepto: semilla.concepto,
        importe: semilla.importe,
        saldoResultante: redondear(saldo),
        tipo: semilla.tipo,
        tarjetaId: semilla.tarjetaId,
        comercio: semilla.comercio,
        referencia: semilla.referencia,
        destinatario: semilla.destinatario,
        ibanDestino: semilla.ibanDestino,
      };
    })
    .reverse();
}

const TARJETA_PRINCIPAL: TarjetaCuenta = {
  id: 1,
  numero: '411111******1234',
  estado: 'ACTIVA',
  limiteDiario: 3000,
  titular: 'Ana García',
  caducidad: '12/28',
};

const TARJETA_SEGUNDA: TarjetaCuenta = {
  id: 2,
  numero: '411111******5678',
  estado: 'ACTIVA',
  limiteDiario: 1500,
  titular: 'Ana García',
  caducidad: '06/29',
};

const TARJETA_AHORRO: TarjetaCuenta = {
  id: 3,
  numero: '411111******9012',
  estado: 'ACTIVA',
  limiteDiario: 3000,
  titular: 'Ana García',
  caducidad: '09/27',
};

const MOVIMIENTOS_PRINCIPAL = construirMovimientos(1, 1000, [
  {
    fecha: fecha(29, '08:15'),
    concepto: 'Devolución de Hacienda',
    importe: 250,
    tipo: 'INGRESO',
  },
  {
    fecha: fecha(29, '10:05'),
    concepto: 'Alquiler',
    importe: -650,
    tipo: 'GASTO',
  },
  {
    fecha: fecha(28, '18:32'),
    concepto: 'Compra en Mercadona',
    importe: -54.3,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Mercadona',
    referencia: 'MER-1842',
  },
  {
    fecha: fecha(27, '09:12'),
    concepto: 'Cafetería Central',
    importe: -3.2,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Cafetería Central',
    referencia: 'CAF-0921',
  },
  {
    fecha: fecha(26, '12:40'),
    concepto: 'Transferencia a Laura',
    importe: -120,
    tipo: 'GASTO',
    destinatario: 'Laura Pérez',
    ibanDestino: 'ES7620770024003102575766',
  },
  {
    fecha: fecha(25, '16:18'),
    concepto: 'Bizum recibido de Carlos',
    importe: 25,
    tipo: 'INGRESO',
  },
  {
    fecha: fecha(24, '20:05'),
    concepto: 'Amazon',
    importe: -39.99,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Amazon',
    referencia: 'AMZ-7781',
  },
  {
    fecha: fecha(23, '07:50'),
    concepto: 'Gasolinera Repsol',
    importe: -60,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Repsol',
  },
  {
    fecha: fecha(22, '06:00'),
    concepto: 'Netflix',
    importe: -12.99,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Netflix',
  },
  {
    fecha: fecha(21, '17:35'),
    concepto: 'Farmacia',
    importe: -18.45,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Farmacia Central',
  },
  {
    fecha: fecha(20, '19:20'),
    concepto: 'Supermercado Lidl',
    importe: -47.8,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Lidl',
  },
  {
    fecha: fecha(19, '11:10'),
    concepto: 'Transferencia recibida de Ana',
    importe: 150,
    tipo: 'INGRESO',
    destinatario: 'Ana López',
  },
  {
    fecha: fecha(18, '21:15'),
    concepto: 'Restaurante El Puerto',
    importe: -64.5,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'El Puerto',
  },
  {
    fecha: fecha(17, '13:25'),
    concepto: 'Compra en Zara',
    importe: -79.95,
    tipo: 'GASTO',
    tarjetaId: 2,
    comercio: 'Zara',
    referencia: 'ZAR-4410',
  },
  {
    fecha: fecha(16, '08:00'),
    concepto: 'Recibo de luz',
    importe: -72.1,
    tipo: 'GASTO',
  },
  {
    fecha: fecha(15, '09:45'),
    concepto: 'Cafetería Central',
    importe: -4.1,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Cafetería Central',
  },
  {
    fecha: fecha(14, '08:00'),
    concepto: 'Nómina de diciembre',
    importe: 1800,
    tipo: 'INGRESO',
  },
  {
    fecha: fecha(14, '09:00'),
    concepto: 'Alquiler',
    importe: -650,
    tipo: 'GASTO',
  },
  {
    fecha: fecha(13, '18:30'),
    concepto: 'Compra en Mercadona',
    importe: -61.2,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Mercadona',
    referencia: 'MER-2093',
  },
  {
    fecha: fecha(12, '20:10'),
    concepto: 'Amazon',
    importe: -24.99,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Amazon',
    referencia: 'AMZ-8102',
  },
  {
    fecha: fecha(11, '12:00'),
    concepto: 'Bizum a Marta',
    importe: -30,
    tipo: 'GASTO',
    destinatario: 'Marta Sánchez',
  },
  {
    fecha: fecha(10, '07:40'),
    concepto: 'Gasolinera Repsol',
    importe: -55,
    tipo: 'GASTO',
    tarjetaId: 2,
    comercio: 'Repsol',
  },
  {
    fecha: fecha(9, '20:30'),
    concepto: 'Cine',
    importe: -18,
    tipo: 'GASTO',
    tarjetaId: 2,
    comercio: 'Cines Lys',
  },
  {
    fecha: fecha(8, '11:15'),
    concepto: 'Transferencia a Javier',
    importe: -200,
    tipo: 'GASTO',
    destinatario: 'Javier Ruiz',
    ibanDestino: 'ES9121000418450200051332',
  },
  {
    fecha: fecha(7, '16:20'),
    concepto: 'Devolución Amazon',
    importe: 24.99,
    tipo: 'INGRESO',
    comercio: 'Amazon',
    referencia: 'AMZ-8102',
  },
  {
    fecha: fecha(6, '19:05'),
    concepto: 'Supermercado Lidl',
    importe: -38.7,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Lidl',
  },
  {
    fecha: fecha(5, '09:10'),
    concepto: 'Cafetería Central',
    importe: -3.5,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Cafetería Central',
  },
  {
    fecha: fecha(4, '08:00'),
    concepto: 'Recibo de agua',
    importe: -28.4,
    tipo: 'GASTO',
  },
  {
    fecha: fecha(3, '17:45'),
    concepto: 'Compra en Fnac',
    importe: -45,
    tipo: 'GASTO',
    tarjetaId: 2,
    comercio: 'Fnac',
    referencia: 'FNC-3388',
  },
  {
    fecha: fecha(0, '18:10'),
    concepto: 'Compra en Mercadona',
    importe: -32.45,
    tipo: 'GASTO',
    tarjetaId: 1,
    comercio: 'Mercadona',
    referencia: 'MER-2214',
  },
]);

const MOVIMIENTOS_AHORRO = construirMovimientos(2, 2500, [
  {
    fecha: fecha(25, '10:00'),
    concepto: 'Transferencia desde cuenta principal',
    importe: 500,
    tipo: 'INGRESO',
  },
  {
    fecha: fecha(23, '08:30'),
    concepto: 'Intereses',
    importe: 12.3,
    tipo: 'INGRESO',
  },
  {
    fecha: fecha(20, '17:40'),
    concepto: 'Compra en Ikea',
    importe: -89,
    tipo: 'GASTO',
    tarjetaId: 3,
    comercio: 'Ikea',
    referencia: 'IKE-5521',
  },
  {
    fecha: fecha(17, '06:00'),
    concepto: 'Suscripción Spotify',
    importe: -10.99,
    tipo: 'GASTO',
    tarjetaId: 3,
    comercio: 'Spotify',
  },
  {
    fecha: fecha(14, '09:15'),
    concepto: 'Transferencia desde cuenta principal',
    importe: 300,
    tipo: 'INGRESO',
  },
  {
    fecha: fecha(12, '18:20'),
    concepto: 'Compra en Decathlon',
    importe: -54.95,
    tipo: 'GASTO',
    tarjetaId: 3,
    comercio: 'Decathlon',
    referencia: 'DEC-1190',
  },
  {
    fecha: fecha(10, '21:00'),
    concepto: 'Restaurante',
    importe: -38,
    tipo: 'GASTO',
    tarjetaId: 3,
    comercio: 'La Huerta',
  },
  {
    fecha: fecha(8, '11:30'),
    concepto: 'Devolución Decathlon',
    importe: 54.95,
    tipo: 'INGRESO',
    comercio: 'Decathlon',
    referencia: 'DEC-1190',
  },
  {
    fecha: fecha(6, '16:45'),
    concepto: 'Compra en MediaMarkt',
    importe: -129,
    tipo: 'GASTO',
    tarjetaId: 3,
    comercio: 'MediaMarkt',
    referencia: 'MM-7024',
  },
  {
    fecha: fecha(4, '12:10'),
    concepto: 'Transferencia recibida',
    importe: 75,
    tipo: 'INGRESO',
    destinatario: 'Ana García',
  },
  {
    fecha: fecha(2, '19:30'),
    concepto: 'Compra en Mercadona',
    importe: -46.2,
    tipo: 'GASTO',
    tarjetaId: 3,
    comercio: 'Mercadona',
    referencia: 'MER-2298',
  },
  {
    fecha: fecha(0, '09:05'),
    concepto: 'Cafetería',
    importe: -4.5,
    tipo: 'GASTO',
    tarjetaId: 3,
    comercio: 'Cafetería Central',
  },
]);

export const CUENTAS_MOCK: readonly CuentaMock[] = [
  {
    clienteId: CLIENTE_DEMO_ID,
    id: 1,
    alias: 'Cuenta principal',
    iban: 'ES9412340000000000000001',
    saldo: 1000,
    disponible: 1000,
    cerrada: false,
    tarjetas: [TARJETA_PRINCIPAL, TARJETA_SEGUNDA],
    movimientos: MOVIMIENTOS_PRINCIPAL,
  },
  {
    clienteId: CLIENTE_DEMO_ID,
    id: 2,
    alias: 'Cuenta de ahorro',
    iban: 'ES9412340000000000000002',
    saldo: 2500,
    disponible: 2450,
    cerrada: false,
    tarjetas: [TARJETA_AHORRO],
    movimientos: MOVIMIENTOS_AHORRO,
  },
];
