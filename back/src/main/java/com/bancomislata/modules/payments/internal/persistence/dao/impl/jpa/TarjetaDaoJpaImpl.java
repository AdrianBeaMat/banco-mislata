package com.bancomislata.modules.payments.internal.persistence.dao.impl.jpa;

import com.bancomislata.modules.payments.internal.persistence.dao.TarjetaDao;
import com.bancomislata.modules.payments.internal.persistence.dao.entity.TarjetaEntity;
import jakarta.persistence.EntityManager;
import java.util.List;
import org.springframework.stereotype.Repository;

/**
 * Implementación JPA del DAO de tarjetas, con {@link EntityManager} puro (sin
 * Spring Data JPA). Spring inyecta por constructor un EntityManager compartido
 * y seguro en transacción, que delega en el del contexto de persistencia.
 */
@Repository
public class TarjetaDaoJpaImpl implements TarjetaDao {

    private final EntityManager em;

    /**
     * Crea el DAO con el {@link EntityManager} que sirve Spring.
     *
     * @param em EntityManager de la unidad de persistencia del proyecto
     */
    public TarjetaDaoJpaImpl(EntityManager em) {
        this.em = em;
    }

    @Override
    public List<TarjetaEntity> buscarPorCuenta(Long cuentaId) {
        return em.createQuery("select t from TarjetaEntity t where t.cuentaId = :cuentaId", TarjetaEntity.class)
                .setParameter("cuentaId", cuentaId)
                .getResultList();
    }
}
