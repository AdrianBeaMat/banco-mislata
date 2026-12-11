---
name: do-wiki-update
description: Corrige lo que el agente hizo mal y lo deja escrito en la wiki para que no se repita - cuando el usuario cambia algo que hizo el agente o le dice que algo está mal (una versión, una regla, una forma de hacerlo), aplica la corrección en el código si hace falta, actualiza la wiki con la skill k-wiki y lo commitea con do-git-commit. Usar SIEMPRE que el usuario corrija al agente, le diga que algo está mal o cambie algo que hizo, y cuando se escriba /do-wiki-update.
argument-hint: '[la corrección, por ejemplo: el back va en Java 25, no en 21]'
---

# do-wiki-update

Cuando el usuario corrige al agente, la corrección no se queda en la conversación: se aplica, se
escribe en la wiki y se commitea, para que el siguiente agente (o persona) ya lo haga bien.

## Cuándo

- El usuario dice que algo que hizo o dijo el agente está mal ("tiene que ser Java 25, no 21").
- El usuario cambia a mano algo que hizo el agente y se lo cuenta.
- Se escribe `/do-wiki-update`, con o sin la corrección como argumento.

Si la corrección no está clara (qué está mal o cómo tiene que quedar), se pregunta antes de tocar
nada.

## Pasos

1. **Entender la corrección.** Qué estaba mal, cómo tiene que quedar y por qué, si el usuario lo
   ha dicho. Se busca en el repositorio todo lo que dependa de ella (`grep` del valor viejo en el
   código, la configuración y la wiki; no en `agents_plans/`, que no se mantienen).
2. **Arreglar el código**, si la corrección lo toca, siguiendo `AGENTS.md`: antes de cambiar
   `back/` o `front/`, sus skills y las páginas de la wiki que pide.
3. **Actualizar la wiki.** Se carga la skill `k-wiki` y se siguen sus reglas: se reescribe la
   página que contaba lo que estaba mal (sin "antes era X, ahora es Y"), y si la corrección es una
   decisión no obvia, con alternativas descartadas, va como ADR en el `ADR.md` de su carpeta. Si
   la wiki no decía nada de ello, se añade donde lo buscaría quien lo necesite. Si cambia una
   `description`, también en `index.md`.
4. **Comprobar.** Si se ha tocado código, se compila y se pasan los tests que diga `AGENTS.md`
   (en `back/`, `mvnw package`). Si un test falla, se arregla el código, no el test.
5. **Commitear** con la skill `do-git-commit`: un commit con el arreglo del código y la página de
   la wiki juntos, porque son el mismo cambio.
6. **Contar** al usuario en dos o tres líneas qué se ha cambiado (código y páginas de la wiki) y el
   commit.

## Límites

- No se toca `agents_plans/`: los planes son históricos.
- Las correcciones sobre cómo trabajar con el usuario (no sobre el proyecto) van en `AGENTS.md`,
  no en la wiki.
- Nunca se commitea a mano: siempre con `do-git-commit`.
