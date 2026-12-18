INSERT INTO cliente (id, nombre, tipo)
VALUES (1, 'Ana García', 'PARTICULAR');

UPDATE cuenta
SET alias = 'Cuenta principal', cliente_id = 1
WHERE id = 1;

INSERT INTO cuenta (id, iban, alias, saldo, disponible, cerrada, cliente_id)
VALUES (2, 'ES9412340000000000000002', 'Cuenta de ahorro', 2500.00, 2450.00, FALSE, 1);

INSERT INTO tarjeta (id, cuenta_id, numero, estado, limite_diario)
VALUES (2, 1, '41111111111115678', 'ACTIVA', 1500.00),
       (3, 2, '41111111111119012', 'ACTIVA', 3000.00);

INSERT INTO movimiento (id, cuenta_id, fecha, concepto, importe, saldo_resultante, tipo, tarjeta_id, comercio, referencia, destinatario, iban_destino)
VALUES (1, 1, '2026-12-15 09:00:00', 'Nómina',                1200.00, 1200.00, 'INGRESO', NULL, NULL,           NULL,      NULL, NULL),
       (2, 1, '2026-12-15 14:30:00', 'Compra con tarjeta',   -100.00, 1100.00, 'GASTO',   1,    'Supermercado', 'REF-001', NULL, NULL),
       (3, 1, '2026-12-16 10:15:00', 'Recibo de la luz',     -100.00, 1000.00, 'GASTO',   NULL, NULL,           NULL,      NULL, NULL),
       (4, 2, '2026-12-15 09:30:00', 'Ingreso inicial',      2500.00, 2500.00, 'INGRESO', NULL, NULL,           NULL,      NULL, NULL),
       (5, 2, '2026-12-15 16:45:00', 'Compra con tarjeta',   -150.00, 2350.00, 'GASTO',   3,    NULL,           NULL,      NULL, NULL),
       (6, 2, '2026-12-16 12:00:00', 'Transferencia recibida', 150.00, 2500.00, 'INGRESO', NULL, NULL,           NULL,      NULL, NULL);
