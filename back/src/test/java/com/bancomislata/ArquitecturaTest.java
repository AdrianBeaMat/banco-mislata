package com.bancomislata;

import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.classes;
import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses;

import com.tngtech.archunit.core.domain.JavaClass;
import com.tngtech.archunit.core.importer.ImportOption;
import com.tngtech.archunit.junit.AnalyzeClasses;
import com.tngtech.archunit.junit.ArchTest;
import com.tngtech.archunit.lang.ArchCondition;
import com.tngtech.archunit.lang.ArchRule;
import com.tngtech.archunit.lang.ConditionEvents;
import com.tngtech.archunit.lang.SimpleConditionEvent;

@AnalyzeClasses(packages = "com.bancomislata", importOptions = ImportOption.DoNotIncludeTests.class)
class ArquitecturaTest {

    /** Incluye la API pública y los DTO del propio módulo, que tampoco deben enseñar nada de internal. */
    @ArchTest
    static final ArchRule nadie_usa_internal_desde_fuera =
            noClasses().that().resideOutsideOfPackage("..ledger.internal..")
                    .should().dependOnClassesThat().resideInAPackage("..ledger.internal..");

    @ArchTest
    static final ArchRule los_controladores_solo_usan_casos_de_uso =
            noClasses().that().haveSimpleNameEndingWith("Controller")
                    .should().dependOnClassesThat()
                    .resideInAnyPackage("..internal.domain..", "..internal.application..", "..internal.persistence..");

    /** El manejador de errores sí conoce las excepciones del dominio, pero no lo demás. */
    @ArchTest
    static final ArchRule la_capa_controller_no_se_salta_los_casos_de_uso =
            noClasses().that().resideInAPackage("..internal.controller..")
                    .should().dependOnClassesThat().haveSimpleNameEndingWith("Service")
                    .orShould().dependOnClassesThat().haveSimpleNameEndingWith("Repository");

    @ArchTest
    static final ArchRule los_casos_de_uso_llegan_a_los_datos_por_el_servicio =
            noClasses().that().resideInAPackage("..internal.usecase..")
                    .should().dependOnClassesThat().haveSimpleNameEndingWith("Repository")
                    .orShould().dependOnClassesThat()
                    .resideInAnyPackage("..internal.controller..", "..internal.persistence..");

    @ArchTest
    static final ArchRule el_dominio_no_depende_de_las_otras_capas =
            noClasses().that().resideInAPackage("..internal.domain..")
                    .should().dependOnClassesThat()
                    .resideInAnyPackage("..internal.controller..", "..internal.usecase..",
                            "..internal.application..", "..internal.persistence..", "..ledger.dto..");

    @ArchTest
    static final ArchRule los_casos_de_uso_no_se_llaman_entre_si =
            classes().that().haveSimpleNameEndingWith("UseCase").should(noDependerDeOtroCasoDeUso());

    @ArchTest
    static final ArchRule la_api_publica_no_depende_de_los_casos_de_uso =
            noClasses().that().haveSimpleNameEndingWith("Module")
                    .or().resideInAPackage("..internal.application..")
                    .should().dependOnClassesThat().resideInAPackage("..internal.usecase..");

    private static ArchCondition<JavaClass> noDependerDeOtroCasoDeUso() {
        return new ArchCondition<>("no depender de otro caso de uso") {
            @Override
            public void check(JavaClass casoDeUso, ConditionEvents events) {
                casoDeUso.getDirectDependenciesFromSelf().stream()
                        .filter(dependencia -> dependencia.getTargetClass().getSimpleName().endsWith("UseCase"))
                        .filter(dependencia -> !dependencia.getTargetClass().equals(casoDeUso))
                        .forEach(dependencia -> events.add(
                                SimpleConditionEvent.violated(casoDeUso, dependencia.getDescription())));
            }
        };
    }
}
