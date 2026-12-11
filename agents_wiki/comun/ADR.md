---
description: Decisiones que afectan al back y al front y por qué, como el idioma de los nombres del código.
---

# ADR común

Las decisiones que valen para las dos partes del proyecto, con su contexto, las alternativas que se descartaron y sus consecuencias. Cómo se aplican está en [la arquitectura](arquitectura.md).

## ADR-01 · Los nombres del dominio van en inglés y el resto, en castellano

### Contexto

El modelo de datos del banco está en inglés (`Account`, `Movement`, `iban`, `balance`), mientras que la aplicación, su documentación y las piezas técnicas de los apuntes (`mlt-tabla`, `dialogo-confirmar`) están en castellano. Hay que decidir en qué idioma va cada nombre del código.

### Decisión

En el back y en el front, el dominio, con sus operaciones y sus reglas, se nombra en inglés, como en el modelo de datos. Las piezas técnicas que no son del dominio, los textos de la pantalla y las URL del front van en castellano.

### Alternativas descartadas

- **Traducir el dominio al castellano** (`Cuenta`, `Movimiento`): cada entidad y cada campo tendría dos nombres, el del modelo de datos y el del código, y habría que traducir de uno a otro continuamente.

### Consecuencias

- Un mismo nombre puede mezclar los dos idiomas: la parte del dominio en inglés y la técnica en castellano.
- Las palabras de [el glosario del dominio](../dominio/glosario.md) no son las del código. Su correspondencia está en [la arquitectura](arquitectura.md#los-nombres).
