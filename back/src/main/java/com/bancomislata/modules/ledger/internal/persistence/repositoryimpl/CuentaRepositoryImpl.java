package com.bancomislata.modules.ledger.internal.persistence.repositoryimpl;

import com.bancomislata.modules.ledger.internal.domain.model.Cuenta;
import com.bancomislata.modules.ledger.internal.domain.repository.CuentaRepository;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import org.springframework.stereotype.Repository;

/**
 * Implementación en memoria de CuentaRepository. PROVISIONAL: sin base de datos
 * por ahora. Cuando se implemente la persistencia (JPA con Hibernate y Flyway,
 * según ADR-02 y ADR-03), delegará en el DAO correspondiente.
 */
@Repository
public class CuentaRepositoryImpl implements CuentaRepository {

    private final Map<Long, Cuenta> cuentas = new HashMap<>();

    public CuentaRepositoryImpl() {
        cuentas.put(1L, new Cuenta(1L, "ES9412340000000000000001",
                new BigDecimal("1000.00"), new BigDecimal("1000.00"), false));
    }

    @Override
    public Optional<Cuenta> buscarPorId(Long id) {
        return Optional.ofNullable(cuentas.get(id));
    }
}
