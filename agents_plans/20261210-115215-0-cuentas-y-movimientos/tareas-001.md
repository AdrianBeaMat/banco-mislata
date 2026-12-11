---
description: Proyecto back con el módulo cuentas, sus endpoints REST en memoria y sus tests.
---

# Fase 1 · API en Java

Deja `back/` funcionando: los endpoints del contrato de [tareas.md](tareas.md), con los datos en memoria y los tests en verde.

- [✅] Crear `back/` con el módulo `cuentas` completo y sus tests.
  - Proyecto Maven con wrapper, Java 21 y Spring Boot 4.2.0 (web, validación, Spring Modulith y ArchUnit), paquete base `com.bancomislata`.
  - Módulo `cuentas` con la estructura de `/agents_wiki/back/arquitectura.md`: `CuentasModule`, `dto/` e `internal/` con `application`, `controller`, `usecase`, `domain` y `persistence`. Interfaz del repositorio en `domain` e implementación en memoria, segura con peticiones simultáneas, en `persistence`.
  - Todos los endpoints, reglas, errores y datos de ejemplo de `tareas.md`. CORS no: el front usa un proxy.
  - Tests unitarios del servicio y de los casos de uso, tests de los dos controladores con MockMvc (también 400, 404 y 409), `ApplicationModulesTest` y reglas de ArchUnit (nadie usa `internal` desde fuera, `Controller → UseCase → Service`, los casos de uso no se llaman entre sí y `CuentasModule` no depende de ellos).
  - Hecho cuando `./mvnw package` acaba en verde.
- [✅] Comprobar que la API funciona arrancada: `./mvnw package` en verde y, con la aplicación en el puerto 8080, hacer con `curl` el CRUD completo de una cuenta, pedir sus movimientos y un movimiento, y provocar un 400, un 404 y un 409. Parar la aplicación al acabar.
- [✅] Pasar la API al modelo de datos definitivo, que el usuario dio después de las dos tareas anteriores.
  - El módulo `cuentas` pasa a ser `ledger`, con `Account` y `Movement`, y cumple el modelo, el contrato, las reglas y los nombres de [tareas.md](tareas.md). No queda nada del módulo ni de las URL anteriores.
  - Desaparece el borrado y aparece el cierre de cuentas. Los tests se adaptan al contrato nuevo y cubren lo que cambia (cerrar, cerrar dos veces, editar una cerrada, IBAN de una cerrada, campos nuevos).
  - Hecho cuando `./mvnw clean package` acaba en verde y, con la aplicación arrancada en el puerto 8080, todas las peticiones del contrato responden con `curl` como dice la tabla.
