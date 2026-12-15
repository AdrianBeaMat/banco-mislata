package com.bancomislata.modules.payments.internal.persistence.repositoryimpl;

import com.bancomislata.modules.payments.internal.domain.model.EstadoTarjeta;
import com.bancomislata.modules.payments.internal.domain.model.Tarjeta;
import com.bancomislata.modules.payments.internal.domain.repository.TarjetaRepository;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.stereotype.Repository;

/**
 * Implementación en memoria de TarjetaRepository. PROVISIONAL: sin base de
 * datos por ahora. Cuando se implemente la persistencia (JPA con Hibernate y
 * Flyway, según ADR-02 y ADR-03), delegará en el DAO correspondiente.
 */
@Repository
public class TarjetaRepositoryImpl implements TarjetaRepository {

    private final Map<Long, Tarjeta> tarjetas = new ConcurrentHashMap<>();

    public TarjetaRepositoryImpl() {
        tarjetas.put(1L, new Tarjeta(1L, 1L, "4111111111111234",
                EstadoTarjeta.ACTIVA, new BigDecimal("3000.00")));
    }

    @Override
    public List<Tarjeta> buscarPorCuenta(Long cuentaId) {
        return tarjetas.values().stream()
                .filter(tarjeta -> tarjeta.cuentaId().equals(cuentaId))
                .toList();
    }
}
