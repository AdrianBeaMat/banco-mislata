package com.bancomislata.modules.ledger.internal.persistence.dao.impl.jpa;

import com.bancomislata.modules.ledger.internal.persistence.dao.CuentaDao;
import com.bancomislata.modules.ledger.internal.persistence.dao.entity.CuentaEntity;
import jakarta.persistence.EntityManager;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Repository;

/**
 * Implementación JPA del DAO de cuentas, con {@link EntityManager} puro (sin
 * Spring Data JPA). Spring inyecta por constructor un EntityManager compartido
 * y seguro en transacción, que delega en el del contexto de persistencia.
 */
@Repository
public class CuentaDaoJpaImpl implements CuentaDao {

    private final EntityManager em;

    /**
     * Crea el DAO con el {@link EntityManager} que sirve Spring.
     *
     * @param em EntityManager de la unidad de persistencia del proyecto
     */
    public CuentaDaoJpaImpl(EntityManager em) {
        this.em = em;
    }

    @Override
    public Optional<CuentaEntity> buscarPorId(Long id) {
        return Optional.ofNullable(em.find(CuentaEntity.class, id));
    }

    @Override
    public List<CuentaEntity> buscarPorCliente(Long clienteId) {
        return em.createQuery(
                        "select c from CuentaEntity c where c.clienteId = :clienteId order by c.id asc",
                        CuentaEntity.class)
                .setParameter("clienteId", clienteId)
                .getResultList();
    }
}
