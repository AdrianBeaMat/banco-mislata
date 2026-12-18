INSERT INTO cuenta (id, iban, saldo, disponible, cerrada)
VALUES (1, 'ES9412340000000000000001', 1000.00, 1000.00, FALSE);

INSERT INTO tarjeta (id, cuenta_id, numero, estado, limite_diario)
VALUES (1, 1, '4111111111111234', 'ACTIVA', 3000.00);
