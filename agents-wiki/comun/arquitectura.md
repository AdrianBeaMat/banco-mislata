---
description: Visión general del back modular, el front Angular y cómo se comunican
---

# Arquitectura

El proyecto tiene dos partes, cada una en su propio lenguaje y con su propia estructura de carpetas:

- **El back**, en Java + Spring Boot: un **monolito modular**, es decir, un único despliegue
  organizado en **módulos de negocio** (`bank`, `client`, `worker`, `ledger` y `payments`) con
  límites explícitos y verificables. Cada módulo expone una **API pública** y sus **DTO** en
  `external/`; el resto de su código queda en `internal/`, con sus capas. En detalle en
  [la arquitectura del back](../back/arquitectura.md).
- **El front**, en Angular + Angular Material: los componentes los pone Material y el aspecto de la
  app lo decide el **sistema de diseño**, escrito en SASS en `src/styles/`. La estructura de
  carpetas de `src/app/` y las reglas de importación están en
  [la arquitectura del front](../front/arquitectura.md).

## Esquema de las dos partes

```text
back/  (Java + Spring Boot, un único despliegue)
└─ src/main/java/com/bancomislata/
   ├─ BancoApplication.java             arranca la aplicación
   └─ modules/
      ├─ bank/                          un módulo por capacidad de negocio
      │  ├─ external/                   API pública (BankApi) y DTO públicos
      │  └─ internal/                   implementación privada del módulo
      │     ├─ application/             casos de uso y BankApiImpl
      │     ├─ controller/              entrada HTTP del módulo
      │     ├─ domain/                  modelos, repositorios y servicios
      │     └─ persistence/             repositorios, mappers, DAO y entidades
      ├─ client/
      ├─ worker/                        (misma estructura que bank)
      ├─ ledger/
      └─ payments/
```

```text
front/
└─ src/
   ├─ styles/                           SASS del sistema de diseño (tokens, overrides de Material)
   │  ├─ s01_utilities/
   │  ├─ s02_vendor/
   │  ├─ s03_base/
   │  ├─ s04_components/
   │  ├─ s05_layouts/
   │  └─ s06_global/
   └─ app/
      ├─ api/                           todo lo que habla con el servidor
      │  ├─ api.ts                      API_BASE_URL y apiUrl()
      │  ├─ <controller>/               un servicio por controller Java, con sus modelos
      │  └─ views/                      modelos que devuelven varios controllers
      ├─ core/
      │  └─ auth/                       la sesión: Sesion, guards y authInterceptor
      ├─ shared/
      │  ├─ ui/                         genéricos: componentes, diálogos y layout reutilizables
      │  └─ common/                     propio de esta app: el marco (main-layout) y el login
      ├─ features/
      │  └─ <funcionalidad>/            paginas/, dialogos/ y componentes/ de la funcionalidad
      ├─ app.config.ts                  providers de toda la app
      ├─ app.html                       solo <router-outlet />
      ├─ app.routes.ts                  una ruta por funcionalidad
      └─ app.ts                         componente raíz, mlt-app
```

Un módulo solo se comunica con otro por su `external/`: nunca importa el `internal/` ajeno ni lee
ni escribe sus tablas. Las fronteras y las dependencias entre módulos están en
[la arquitectura del back](../back/arquitectura.md), y las reglas de importación entre carpetas del
front, en [la arquitectura del front](../front/arquitectura.md).

## Cómo se comunican: REST

El front y el back se comunican por HTTP con JSON. La comunicación es siempre la misma cadena:
`features/ → api/ → HTTP (REST) → controller/ → usecase/ → service`.

- **`app/api/` refleja los controllers Java del back**: una carpeta por controller, en kebab-case y
  sin el sufijo `Controller` (`CuentaBancariaController` → `api/cuenta-bancaria/`). Dentro van el
  servicio `<controller>-api.ts` y los `.model.ts` de lo que devuelve.
- **Las URLs las monta `api/`**: `api.ts` define la URL base `API_BASE_URL` y la función `apiUrl()`,
  que construye la URL de cada endpoint. Los servicios de `api/` no escriben URLs a mano.
- **Las lecturas de los servicios devuelven `httpResource`**: es lo que reciben las páginas a
  través de `mlt-recurso`, que muestra la carga, los errores y los datos. Las escrituras (crear,
  modificar, borrar) devuelven un `Observable` de `HttpClient`.
- **El contrato son los DTO públicos de los módulos**: lo que el back devuelve es lo que los
  módulos exponen en su `external/`; los `.model.ts` de `api/` son su reflejo en TypeScript. El
  front no conoce nada del `internal/` de ningún módulo.
- **Estados, errores y CORS**: el detalle va en [la API del front](../front/api.md) y la forma del
  cuerpo del error, en [comun/api.md](api.md).

## La sesión

Hoy no hay sesión: el front todavía no tiene código y el back no comprueba accesos (ver
[la API del front](../front/api.md)). Lo que sigue es el diseño acordado:

La sesión de la persona usuaria la lleva el front, en `core/auth/`:

- `Sesion` guarda quién ha entrado.
- Los guards controlan el acceso a las rutas: `authGuard` manda al login si no hay sesión y
  `loginGuard` saca del login si ya la hay.
- `authInterceptor` acompaña cada petición HTTP; cuando el servidor dice que la sesión ha caducado,
  manda a la persona usuaria al login.

El detalle de cada pieza está en [Core](../front/core.md).

---

Fuentes:

- [DIW · Angular: Estructura de carpetas](https://logongas.es/doku.php?id=clase:daw:diw:angular-estructura-carpetas)
- [DWS · Monolito modular](https://cesguiro.es/doku.php/clase/daw/dws/modulith)
