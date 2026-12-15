package com.bancomislata.modules.payments.internal.domain.service.impl;

import com.bancomislata.modules.payments.internal.domain.model.Tarjeta;
import com.bancomislata.modules.payments.internal.domain.repository.TarjetaRepository;
import com.bancomislata.modules.payments.internal.domain.service.TarjetaService;
import java.util.List;
import org.springframework.stereotype.Service;

/**
 * Implementación de las operaciones de negocio sobre tarjetas.
 */
@Service
public class TarjetaServiceImpl implements TarjetaService {

    private final TarjetaRepository tarjetaRepository;

    public TarjetaServiceImpl(TarjetaRepository tarjetaRepository) {
        this.tarjetaRepository = tarjetaRepository;
    }

    @Override
    public List<Tarjeta> tarjetasDeCuenta(Long cuentaId) {
        return tarjetaRepository.buscarPorCuenta(cuentaId);
    }
}
