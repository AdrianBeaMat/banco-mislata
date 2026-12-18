CREATE TABLE cuenta (
    id          BIGINT        NOT NULL AUTO_INCREMENT,
    iban        VARCHAR(34)   NOT NULL,
    saldo       DECIMAL(12,2) NOT NULL,
    disponible  DECIMAL(12,2) NOT NULL,
    cerrada     BOOLEAN       NOT NULL,
    CONSTRAINT pk_cuenta PRIMARY KEY (id),
    CONSTRAINT uk_cuenta_iban UNIQUE (iban)
);

CREATE TABLE tarjeta (
    id            BIGINT        NOT NULL AUTO_INCREMENT,
    cuenta_id     BIGINT        NOT NULL,
    numero        VARCHAR(19)   NOT NULL,
    estado        VARCHAR(16)   NOT NULL,
    limite_diario DECIMAL(12,2) NOT NULL,
    CONSTRAINT pk_tarjeta PRIMARY KEY (id),
    CONSTRAINT uk_tarjeta_numero UNIQUE (numero),
    CONSTRAINT fk_tarjeta_cuenta FOREIGN KEY (cuenta_id) REFERENCES cuenta (id)
);
