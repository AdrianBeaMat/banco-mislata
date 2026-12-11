package com.bancomislata;

import org.junit.jupiter.api.Test;
import org.springframework.modulith.core.ApplicationModules;

class ApplicationModulesTest {

    @Test
    void verificaLaEstructuraDeModulos() {
        ApplicationModules.of(Application.class).verify();
    }
}
