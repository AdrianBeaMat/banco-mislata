---
name: k-back-modules
description: Define la estructura organizativa de los módulos de un proyecto backend basado en una arquitectura de monolito modular. Establece la separación entre external e internal, la interfaz pública del módulo y delega la organización interna de las capas (incluida application) a las skills correspondientes. Se utiliza al crear un nuevo módulo o al revisar la estructura de módulos existentes.
---

# Skill: k-back-modules

## 1. Objetivo

Esta skill define la estructura organizativa que debe seguir cada módulo dentro del proyecto backend.

El proyecto utiliza una arquitectura de **monolito modular**, por lo que la aplicación se divide en módulos independientes a nivel organizativo, cada uno con su propia estructura interna.

Esta skill establece una estructura común para todos los módulos, manteniendo la coherencia y respetando la separación de responsabilidades.

## 2. Estructura general de un módulo

Cada módulo debe tener la siguiente estructura:

```text
modules/
└── nombre-modulo/
    ├── external/
    │   ├── <NombreModulo>Api
    │   └── dto/               (solo si el contrato entre módulos lo necesita)
    └── internal/
        ├── application/
        ├── controller/
        ├── domain/
        └── persistence/
```

El nombre del módulo (`nombre-modulo`) debe:

- Ser identificativo y descriptivo de la funcionalidad que agrupa.
- Utilizar letras minúsculas y separar las palabras con guiones (`-`).
- No contener espacios ni caracteres especiales.

Ejemplo:

```text
modules/
└── gestion-pedidos/
    ├── external/
    │   ├── GestionPedidosApi
    │   └── dto/
    └── internal/
        ├── application/
        ├── controller/
        ├── domain/
        └── persistence/
```

## 3. Organización del módulo

Cada módulo se compone de dos carpetas principales:

### 3.1. external

Contiene el contrato público del módulo, es decir, lo único que otros módulos pueden conocer:

- **`<NombreModulo>Api`**: interfaz de módulo que permite a otros módulos comunicarse con el módulo actual sin conocer sus detalles internos.
- **`dto/`**: DTO públicos del contrato entre módulos (`request/` y `response/`). Solo se crea si el contrato lo necesita; en caso contrario, no debe existir.

Reglas:

- La interfaz de módulo se define siempre en `external/`, al mismo nivel que `internal/`.
- La implementación de la interfaz no se ubica en `external/`, sino en `internal/application/module-implementation/`.
- Los módulos consumidores solo conocen la interfaz y los DTO públicos de `external/`.
- No se deben incluir detalles internos del módulo en `external/`.

### 3.2. internal

Contiene toda la implementación interna del módulo. Dentro de ella se establecen, como mínimo, las siguientes cuatro capas:

- **application:** contiene la estructura definida en la skill `/k-back-application`.
- **controller:** contiene la estructura definida en la skill `/k-back-controller`.
- **domain:** contiene la estructura definida en la skill `/k-back-domain`.
- **persistence:** contiene la estructura definida en la skill `/k-back-persistence`.

Cada capa debe respetar exclusivamente las directrices de su skill correspondiente. Esta skill no duplica, modifica ni redefine las estructuras internas definidas por dichas skills.

### 3.3. application (resumen normativo)

La capa `application` actúa como intermediaria entre `controller` y `domain` y contiene los casos de uso del módulo, además de la implementación de la interfaz pública definida en `external/`.

Responsabilidades:

- Recibe de `controller` DTO propios de esa frontera y devuelve únicamente DTO, nunca modelos de `domain`.
- Orquesta la ejecución de los casos de uso.
- Transforma los datos entre las representaciones de `controller` y de `domain` mediante los mappers.
- Invoca los servicios de `domain` a través de sus interfaces.
- Implementa la interfaz de módulo en `module-implementation/<NombreModulo>ApiImpl`, delegando siempre en un caso de uso.

Estructura resumida:

```text
internal/application/
├── usecase/
│   ├── interfaz/
│   │   └── UseCase<IN, OUT>
│   ├── impl/
│   │   └── <Accion><Entidad>UseCaseImpl
│   ├── dto/
│   │   ├── controller/
│   │   │   ├── request/
│   │   │   └── response/
│   │   └── domain/
│   │       ├── request/
│   │       └── response/
│   └── mapper/
│       ├── <Entidad>ControllerMapper
│       └── <Entidad>DomainMapper
└── module-implementation/
    └── <NombreModulo>ApiImpl
```

Reglas clave:

- `application` no contiene lógica de negocio; la lógica de negocio pertenece a `domain`.
- No accede directamente a `persistence` ni a la base de datos.
- No gestiona peticiones ni respuestas HTTP ni conoce detalles de persistencia.
- No expone modelos de `domain` ni DTO internos fuera del módulo.
- La interfaz de módulo se implementa en `module-implementation/` y nunca accede directamente a `domain` ni a `persistence`.
- Flujo resumido de una operación: `controller → application → domain`.

El detalle normativo completo de esta capa se define en la skill `/k-back-application`. Esta skill solo describe su ubicación y su papel dentro de la organización del módulo.

## 4. Skills de referencia

Para definir la estructura interna de cada módulo, esta skill se apoya en:

- `/k-back-application`
- `/k-back-controller`
- `/k-back-domain`
- `/k-back-persistence`

La responsabilidad de esta skill es exclusivamente la organización general del módulo, la ubicación de sus capas y la definición de la interfaz pública en `external/`.

## 5. Directrices generales

- Todos los módulos deben seguir la misma estructura organizativa.
- Cada módulo debe disponer de sus propias carpetas `external` e `internal`.
- `external` contiene únicamente la interfaz pública del módulo y, si el contrato lo necesita, sus DTO públicos.
- Las cuatro capas principales (`application`, `controller`, `domain` y `persistence`) deben encontrarse dentro de `internal`.
- La estructura interna de cada capa debe respetar su skill correspondiente.
- No añadir carpetas, capas o componentes no definidos en estas directrices.
- Mantener la estructura sencilla y preparada para futuras ampliaciones.

## 6. Alcance actual

Esta skill define la estructura general de los módulos, la distribución inicial de sus carpetas y el papel de la interfaz pública del módulo.

La organización interna de cada capa se delega en su skill correspondiente. No debe anticiparse a futuras decisiones arquitectónicas ni asumir responsabilidades aún no definidas. Cualquier ampliación de la estructura deberá incorporarse posteriormente a esta skill.

## 7. Comprobación final

Al crear o revisar un módulo, verificar que:

- [ ] El módulo se encuentra dentro de `modules/` y su nombre sigue la convención de nombrado.
- [ ] Contiene las carpetas `external` e `internal`.
- [ ] `external` contiene la interfaz de módulo `<NombreModulo>Api` y, solo si es necesario, `dto/` con `request/` y `response/`.
- [ ] Dentro de `internal` existen las capas `application`, `controller`, `domain` y `persistence`.
- [ ] Cada capa respeta la estructura de su skill correspondiente.
- [ ] La implementación de la interfaz de módulo se encuentra en `internal/application/module-implementation/` y delega en casos de uso.
- [ ] No se exponen modelos de `domain` ni DTO internos de `application` fuera del módulo.
- [ ] No existen carpetas o componentes adicionales no contemplados.
