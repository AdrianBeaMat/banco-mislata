---
description: Visión general de la arquitectura, las dos partes del sistema, el idioma de los nombres, cómo se comunican y el formato de los datos y los errores.
---

# Arquitectura

El proyecto tiene dos partes, cada una en su propio lenguaje y con su propia estructura de carpetas:

- **El back**, en Java + Spring Boot: un **monolito modular**, es decir, un único despliegue organizado en **módulos de negocio** (`catalog`, `orders`, `users`, `shipping`...) con límites explícitos y verificables. Cada módulo expone una **API pública** y sus **DTO**; el resto de su código queda en `internal`, con sus capas. En detalle en [la arquitectura del back](../back/arquitectura.md).
- **El front**, en Angular + Angular Material: los componentes los pone Material y el aspecto de la app lo decide el **sistema de diseño**, escrito en SASS en `src/styles/`. La estructura de carpetas de `src/app/` y las reglas de importación están en [la arquitectura del front](../front/arquitectura.md).

## Esquema de las dos partes

El back del esquema es el de una tienda, el ejemplo de los apuntes. En este proyecto el paquete base es `com.bancomislata` y el módulo que hay es `ledger`. Del front, `core/`, el login y `api/views/` son todavía solo la arquitectura que hay que seguir.

```
back/  (Java + Spring Boot, un único despliegue)
└─ src/main/java/.../store/              paquete base de la aplicación
   ├─ catalog/                           un módulo por capacidad de negocio
   │  ├─ CatalogModule                   API pública del módulo (raíz del paquete)
   │  ├─ dto/                            DTO públicos: el contrato con el exterior
   │  └─ internal/                       implementación privada del módulo
   │     ├─ application/                 CatalogModuleImpl
   │     ├─ controller/                  CatalogController
   │     ├─ usecase/                     flujo iniciado por una persona usuaria
   │     ├─ domain/                      CatalogService y los modelos
   │     └─ persistence/                 CatalogRepositoryImpl
   ├─ orders/                            otros módulos de negocio, igual que catalog
   ├─ users/
   └─ shipping/

front/
└─ src/
   ├─ styles/                            SASS del sistema de diseño (tokens, overrides de Material)
   └─ app/
      ├─ api/                            todo lo que habla con el servidor
      │  ├─ api.ts                       API_BASE_URL, apiUrl() y mensajesError()
      │  ├─ <controller>/                un servicio por controller Java, con sus modelos
      │  └─ views/                       modelos que devuelven varios controllers
      ├─ core/
      │  └─ auth/                        la sesión: Sesion, guards y authInterceptor
      ├─ shared/
      │  ├─ ui/                          genéricos: componentes, diálogos y layout reutilizables
      │  └─ common/                      propio de esta app: el marco (main-layout) y el login
      └─ features/
         └─ <funcionalidad>/             paginas/, dialogos/ y componentes/ de la funcionalidad
```

## Los nombres

Valen para las dos partes ([ADR-01](ADR.md)):

| Qué se nombra | Idioma | Ejemplos |
| --- | --- | --- |
| El dominio, sus operaciones y sus reglas | Inglés, como el modelo de datos | `ledger`, `Account`, `CloseAccountUseCase`, `DuplicateIbanException` |
| Las piezas técnicas que no son del dominio | Castellano | `ManejadorErrores`, `DatosDeEjemplo`, `ejecutar`, `mlt-tabla` |
| Los textos de la pantalla y las URL del front | Castellano | «Saldo inicial», `/cuentas` |

Las palabras de [el glosario del dominio](../dominio/glosario.md) se llaman así en el código:

| Dominio | Código |
| --- | --- |
| Cuenta | `Account` |
| Cuenta cerrada | `closed` de `Account` |
| Persona cliente | `clientId` de `Account` |
| Número de cuenta | `iban` |
| Saldo | `balance` de `Account` |
| Saldo inicial | `initialBalance` |
| Movimiento | `Movement` |
| Ingreso y cargo | `amount` de `Movement`, positivo o negativo |
| Saldo posterior | `balance` de `Movement` |

## Cómo se comunican: REST

El front y el back se comunican por HTTP con JSON. La comunicación es siempre la misma cadena:

```
Persona usuaria → features/ → api/ → HTTP (REST) → Controller → UseCase → Service
```

- **`app/api/` refleja los controllers Java del back**: una carpeta por controller, en kebab-case y sin el sufijo `Controller` (`ComunidadAutonomaController` → `api/comunidad-autonoma/`). Dentro van el servicio `<controller>-api.ts` y los `.model.ts` de lo que devuelve y de lo que se le envía.
- **Las URLs las monta `api/`**: `api.ts` define la URL base `API_BASE_URL` y la función `apiUrl()`, que construye la URL de cada endpoint. Los servicios de `api/` no escriben URLs a mano.
- **Las lecturas devuelven `httpResource` y las escrituras, `Promise`** ([ADR-03 del front](../front/ADR.md)): el `httpResource` se le pasa a `mlt-recurso`, que muestra la carga, los errores y los datos; los errores de una escritura los enseña [la página que la hace](../front/arquitectura.md#los-errores-de-una-escritura).
- **El contrato son los DTO públicos de los módulos**: lo que el back devuelve es lo que los módulos exponen en su API pública; los `.model.ts` de `api/` son su reflejo en TypeScript. El front no conoce nada del `internal` de ningún módulo.
- **La URL de un controller es `/api/` y su nombre sin el sufijo `Controller`**, con las mayúsculas de Java: `AccountController` → `/api/Account`. Una operación que no es consultar, crear o cambiar datos añade su nombre al final: `PUT /api/Account/{id}/close` cierra la cuenta.
- **Formato de los datos**: los identificadores son UUID; los importes, números con dos decimales; y las fechas, ISO-8601 en UTC (`2026-10-05T09:10:00Z`).
- **Todos los errores tienen el mismo cuerpo**, una lista de textos en castellano listos para enseñar a la persona usuaria:

  ```json
  {"mensajes": ["El número de cuenta es obligatorio.", "El saldo inicial es obligatorio."]}
  ```

  El código de estado dice qué ha pasado: 400 si los datos no son válidos, 404 si no existe lo que se pide y 409 si los datos son válidos pero chocan con lo que ya hay, como un número de cuenta repetido o una cuenta cerrada.

## La sesión

Todavía no hay login: la API atiende cualquier petición sin saber quién la hace. Cuando lo haya, la sesión de la persona usuaria la llevará el front, en `core/auth/`, con esta arquitectura:

- `Sesion` guarda quién ha entrado.
- Los guards controlan el acceso a las rutas: `authGuard` manda al login si no hay sesión y `loginGuard` saca del login si ya la hay.
- `authInterceptor` acompaña cada petición HTTP; cuando el servidor dice que la sesión ha caducado, manda a la persona usuaria al login.

---

Fuentes:

- [DIW · Angular: Estructura de carpetas](https://logongas.es/doku.php?id=clase:daw:diw:angular-estructura-carpetas)
- [DWS · Monolito modular](https://cesguiro.es/doku.php/clase/daw/dws/modulith)
