CREATE TABLE cliente (
    id      BIGINT      NOT NULL AUTO_INCREMENT,
    nombre  VARCHAR(80) NOT NULL,
    tipo    VARCHAR(16) NOT NULL,
    CONSTRAINT pk_cliente PRIMARY KEY (id)
);

ALTER TABLE cuenta
    ADD COLUMN alias VARCHAR(80) NOT NULL DEFAULT '';

ALTER TABLE cuenta
    ADD COLUMN cliente_id BIGINT NULL,
    ADD INDEX idx_cuenta_cliente (cliente_id),
    ADD CONSTRAINT fk_cuenta_cliente FOREIGN KEY (cliente_id) REFERENCES cliente (id);

CREATE TABLE movimiento (
    id               BIGINT        NOT NULL AUTO_INCREMENT,
    cuenta_id        BIGINT        NOT NULL,
    fecha            DATETIME      NOT NULL,
    concepto         VARCHAR(120)  NOT NULL,
    importe          DECIMAL(12,2) NOT NULL,
    saldo_resultante DECIMAL(12,2) NOT NULL,
    tipo             VARCHAR(10)   NOT NULL,
    tarjeta_id       BIGINT        NULL,
    comercio         VARCHAR(80)   NULL,
    referencia       VARCHAR(80)   NULL,
    destinatario     VARCHAR(120)  NULL,
    iban_destino     VARCHAR(34)   NULL,
    CONSTRAINT pk_movimiento PRIMARY KEY (id),
    INDEX idx_movimiento_cuenta (cuenta_id),
    CONSTRAINT fk_movimiento_cuenta FOREIGN KEY (cuenta_id) REFERENCES cuenta (id),
    CONSTRAINT fk_movimiento_tarjeta FOREIGN KEY (tarjeta_id) REFERENCES tarjeta (id)
);
