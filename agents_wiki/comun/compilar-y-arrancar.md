---
description: Cómo compilar, probar y arrancar el back y el front, qué hace falta tener instalado, cómo se conectan en local y con qué datos empieza.
---

# Compilar y arrancar

## El back

Solo hace falta Java 25: el `pom.xml` compila con `java.version` 25, así que con un JDK 21 no compila. `mvnw` usa el JDK de `JAVA_HOME`, que tiene que ser el 25. Maven no se instala: `back/` lleva el Maven Wrapper (`mvnw`), que lo descarga la primera vez. Las órdenes se lanzan desde `back/`; en PowerShell, con `.\mvnw` en lugar de `./mvnw`.

| Para | Orden |
| --- | --- |
| Compilar y pasar los tests unitarios y de arquitectura | `./mvnw package` |
| Arrancar | `./mvnw spring-boot:run` |

La API queda en `http://localhost:8080/api/`; por ejemplo, `http://localhost:8080/api/Account` devuelve las cuentas.

No hay base de datos que preparar: los datos están en memoria. Cada arranque empieza con las tres cuentas de ejemplo, una de ellas cerrada, de `/back/src/main/java/com/bancomislata/ledger/internal/persistence/DatosDeEjemplo.java`, y al parar se pierde todo lo que se haya cambiado.

## El front

Hace falta Node 22 (desde 22.22.3), 24 (desde 24.15) o 26 en adelante, que son los que admite Angular 22. Angular CLI no se instala aparte: viene con las dependencias y se usa con `npx`. Las órdenes se lanzan desde `front/`.

| Para | Orden |
| --- | --- |
| Instalar las dependencias, la primera vez y cuando cambien | `npm ci` |
| Arrancar | `npx ng serve` |
| Compilar | `npx ng build` |
| Pasar los tests una vez | `npx ng test --watch=false` |

La aplicación queda en `http://localhost:4200/`. `ng serve` reenvía lo que empieza por `/api` a `http://localhost:8080` (`/front/proxy.conf.json`): el back tiene que estar arrancado para que haya datos, y como el navegador solo habla con el puerto 4200, el back no necesita CORS.

`ng build` avisa si el bundle inicial pasa de 550 kB (`budgets` de `/front/angular.json`). El límite es ese porque, aunque las páginas se cargan al abrirlas, ese bundle incluye el código de Angular que comparten y todo el CSS global.
