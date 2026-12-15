---
description: Sesión, guards e interceptor de toda la app
---

# Core

`core/` guarda los servicios **sin interfaz** que valen para toda la aplicación. Cada uno va en la
carpeta de su tema. Hoy solo existe `auth/`; no se añaden carpetas hasta que haya un servicio que
no pertenezca a ninguna funcionalidad ni a `shared/`. El código real va en `/front`.

## Árbol

```text
core/
└── auth/
    ├── sesion.ts             quién ha entrado
    ├── log-in-out.ts         la llamada al API de sesión
    ├── auth-guard.ts         authGuard y loginGuard
    └── auth-interceptor.ts   manda al login si el servidor dice 401
```

`core/` puede importar de `api/`; nadie de `api/` puede importar de `core/`. Los guards se usan en
`app.routes.ts`, que está en [Arquitectura](arquitectura.md).

## Sesion

`Sesion` es el estado de la sesión: quién ha entrado y si hay sesión.

- Guarda el usuario en una señal escribible, para que las plantillas y los guards reaccionen al
  cambio.
- El valor de la señal es un `Usuario` o `null`: sin usuario no hay sesión.
- Expone un getter booleano que comprueba si hay usuario.
- Es un servicio de raíz, para que toda la app vea la misma sesión.
- `Usuario` es el modelo que devuelve el API de sesión. Su forma se fija en `api/sesion/`,
  todavía sin escribir; aquí solo se guarda.

## LogInOut

`LogInOut` hace la llamada al API de sesión y deja el resultado en `Sesion`. No pinta nada y no
navega: eso lo hace la página de login.

| Método | Qué hace |
| --- | --- |
| `entrar(credenciales)` | Llama al API con las credenciales y devuelve el `Observable` con el usuario. |
| `salir()` | Limpia la sesión; si el back necesita invalidarla, hace la llamada de salida. |

- La página de login decide qué hacer si `entrar()` falla.
- El token, la cookie o lo que use el back se guarda en `Sesion` o en un almacén de `core/auth/`;
  no se reparte por las páginas.

## Guards

Los guards deciden si se puede entrar en una zona y se ponen en `app.routes.ts`, en la ruta padre,
no en cada página.

| Guard | Dónde | Qué hace |
| --- | --- | --- |
| `authGuard` | Ruta del marco | Sin sesión, manda al login. |
| `loginGuard` | Ruta del login | Con sesión, manda a la página de inicio. |

- Se devuelve un `UrlTree` y no se llama a `router.navigate()` dentro del guard: así Angular
  resuelve la redirección antes de activar la ruta.

## authInterceptor

El interceptor añade lo que haga falta a cada petición y, si el servidor responde que la sesión ha
caducado, la limpia y manda al login. No se pone un guard por página para eso.

- Si el back usa token, se añade aquí clonando la petición con la cabecera.
- Si el back usa cookie, no hay que añadir nada: el navegador la manda.
- Si la respuesta es `401`, se limpia `Sesion` y se navega al login.
- El interceptor se conecta en `app.config.ts`, en [Arquitectura](arquitectura.md).

## Pendiente

- La forma de `Usuario` y `Credenciales` y las rutas del API de sesión, que dependen de
  `../comun/api.md`.
- Dónde se guarda la sesión entre recargas (memoria, `sessionStorage` o cookie) y cómo se recupera
  al arrancar.
- La llamada de salida, si el back necesita invalidar la sesión en el servidor.
