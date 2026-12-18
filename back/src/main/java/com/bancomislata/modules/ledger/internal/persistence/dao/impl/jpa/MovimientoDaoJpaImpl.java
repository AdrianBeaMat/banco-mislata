package com.bancomislata.modules.ledger.internal.persistence.dao.impl.jpa;

import com.bancomislata.modules.ledger.internal.persistence.dao.MovimientoDao;
import com.bancomislata.modules.ledger.internal.persistence.dao.entity.MovimientoEntity;
import jakarta.persistence.EntityManager;
import java.util.List;
import org.springframework.stereotype.Repository;

/**
 * Implementación JPA del DAO de movimientos, con {@link EntityManager} puro
 * (sin Spring Data JPA). Spring inyecta por constructor un EntityManager
 * compartido y seguro en transacción, que delega en el del contexto de
 * persistencia.
 */
@Repository
public class MovimientoDaoJpaImpl implements MovimientoDao {

    private final EntityManager em;

    /**
     * Crea el DAO con el {@link EntityManager} que sirve Spring.
     *
     * @param em EntityManager de la unidad de persistencia del proyecto
     */
    public MovimientoDaoJpaImpl(EntityManager em) {
        this.em = em;
    }

    @Override
    public List<MovimientoEntity> buscarPorCuenta(Long cuentaId) {
        return em.createQuery(
                        "select m from MovimientoEntity m where m.cuentaId = :cuentaId order by m.fecha asc",
                        MovimientoEntity.class)
                .setParameter("cuentaId", cuentaId)
                .getResultList();
    }
}
