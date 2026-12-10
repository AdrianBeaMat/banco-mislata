---
name: k-back-application
description: Define la estructura y las responsabilidades de la capa application en proyectos backend, organizando casos de uso, DTO, mappers y la implementación de la interfaz de módulo. Se utiliza al crear o revisar la capa application de un módulo.
---

# K-Back-Application

## 1. Objetivo

Esta skill establece las reglas arquitectónicas y organizativas que deben seguir los agentes al desarrollar, modificar o mantener la capa `application` de cualquier módulo backend.

Su objetivo es conseguir una arquitectura limpia, organizada, mantenible y consistente, independientemente del lenguaje de programación, framework o tecnología utilizados.

La capa `application` actúa como intermediaria entre la capa `controller` y la capa `domain`:

- Recibe las peticiones de `controller` mediante DTO propios de esa frontera.
- Orquesta la ejecución de los casos de uso.
- Transforma los datos entre las representaciones de `controller` y de `domain`.
- Invoca los servicios de `domain` utilizando sus modelos.
- Devuelve a `controller` únicamente DTO, nunca modelos del dominio.

Además, esta capa contiene la implementación de la interfaz de módulo que permite la comunicación entre módulos.

La capa `application` no contiene lógica de negocio. La lógica de negocio pertenece a `domain`. Tampoco contiene detalles HTTP, consultas ni acceso directo a datos.

## 2. Estructura obligatoria

La capa `application` se ubica dentro de `internal/`, al mismo nivel que `controller`, `domain` y `persistence`.

La estructura de un módulo debe ser la siguiente:

```text
modules/
└── <nombre-modulo>/
    ├── external/
    │   ├── <NombreModulo>Api              (interfaz de módulo)
    │   └── dto/                           (solo si el contrato entre módulos lo necesita)
    │       ├── request/
    │       └── response/
    └── internal/
        ├── application/
        │   ├── usecase/
        │   │   ├── interfaz/
        │   │   │   └── UseCase<IN, OUT>
        │   │   ├── impl/
        │   │   │   └── <Accion><Entidad>UseCaseImpl
        │   │   ├── dto/
        │   │   │   ├── controllerDTO/
        │   │   │   │   ├── request/
        │   │   │   │   └── response/
        │   │   │   └── domainDTO/
        │   │   │       ├── request/
        │   │   │       └── response/
        │   │   └── mapper/
        │   │       ├── <Entidad>ControllerMapper
        │   │       └── <Entidad>DomainMapper
        │   └── module-implementation/
        │       └── <NombreModulo>ApiImpl
        ├── controller/
        ├── domain/
        └── persistence/
```

Reglas de organización:

- `application/` se crea siempre dentro de `internal/`.
- `usecase/` contiene la lógica de orquestación de las operaciones de la aplicación.
- `module-implementation/` contiene la implementación de la interfaz de módulo definida en `external/`.
- La estructura debe mantenerse estable entre todos los módulos del proyecto.
- Las convenciones de nombres deben adaptarse al lenguaje utilizado. Si el lenguaje no permite guiones en los paquetes, se utilizará el equivalente permitido manteniendo el mismo significado.

## 3. Responsabilidades de cada carpeta

### 3.1. usecase/interfaz/

Contiene el contrato global que implementan todos los casos de uso de la capa `application`.

La interfaz debe ser genérica y reutilizable:

```text
UseCase<IN, OUT>
    OUT execute(IN input)
```

Reglas:

- Debe existir una única interfaz global de casos de uso.
- La interfaz debe definir un único método de ejecución.
- Debe parametrizar el tipo de entrada y el tipo de salida.
- Los tipos de entrada y salida deben ser DTO de la capa `application`, nunca modelos de `domain` ni tipos HTTP.
- Cuando una operación no tenga entrada, se utilizará el tipo vacío o equivalente del lenguaje (`Void` o similar).
- Cuando una operación no tenga salida, se utilizará el tipo vacío o equivalente del lenguaje (`Void` o similar).
- No se deben crear interfaces específicas por caso de uso salvo que el proyecto lo justifique de forma explícita.
- No debe contener lógica ni dependencias técnicas.

### 3.2. usecase/impl/

Contiene las implementaciones de los casos de uso.

Cada clase representa una operación concreta de la aplicación y contiene la orquestación necesaria para ejecutarla.

Reglas:

- Cada caso de uso debe implementar la interfaz global `UseCase<IN, OUT>`.
- Cada clase debe corresponder a una operación funcional concreta.
- El nombre debe ser descriptivo e incluir la acción y la entidad sobre la que se actúa, con el sufijo `UseCaseImpl`.
- Debe recibir el DTO de entrada de `controller` y devolver el DTO de salida de `controller`.
- Debe transformar el DTO de entrada de `controller` en el DTO de entrada de `domain` mediante los mappers.
- Debe transformar el DTO de entrada de `domain` en el modelo que espera el servicio de `domain` mediante los mappers.
- Debe invocar los servicios de `domain` a través de sus interfaces.
- Debe transformar los modelos devueltos por `domain` en DTO de salida de `domain` y, posteriormente, en DTO de salida de `controller`.
- Debe lanzar o propagar las excepciones definidas por `domain` cuando corresponda.
- No debe contener reglas de negocio. Solo orquesta y transforma.
- No debe acceder directamente a `persistence` ni a la base de datos.
- No debe gestionar peticiones ni respuestas HTTP.
- No debe exponer modelos de `domain` hacia `controller`.
- No debe duplicar lógica entre casos de uso. Si dos casos comparten comportamiento, debe extraerse a un componente reutilizable de la propia capa.

Ejemplo conceptual:

```text
CrearPedidoUseCaseImpl implements UseCase<CrearPedidoControllerRequest, CrearPedidoControllerResponse>
```

### 3.3. usecase/dto/controller/

Contiene los DTO que definen el contrato entre la capa `application` y la capa `controller`.

Se divide en:

#### request/

Contiene los DTO que recibe un caso de uso desde `controller`.

Reglas:

- Cada DTO debe representar la información necesaria para ejecutar un caso de uso concreto.
- Debe incluir únicamente los campos necesarios.
- No debe contener anotaciones ni detalles propios del protocolo HTTP.
- No debe contener modelos de `domain`.
- No debe contener lógica de negocio.

#### response/

Contiene los DTO que un caso de uso devuelve a `controller`.

Reglas:

- Cada DTO debe representar la información que se devuelve a `controller`.
- Debe incluir únicamente los campos necesarios.
- No debe exponer modelos de `domain`.
- No debe incluir información interna que no deba salir de la capa.
- No debe contener lógica de negocio.

La capa `controller` puede reutilizar estos DTO como contrato HTTP o mantener DTO HTTP propios y convertirlos mediante sus mappers. En ningún caso debe pasar modelos de `domain` a un caso de uso.

### 3.4. usecase/dto/domain/

Contiene los DTO que definen el contrato entre la capa `application` y la capa `domain`.

Se divide en:

#### request/

Contiene los DTO que la capa `application` utiliza para preparar la información que enviará a `domain`.

Reglas:

- Debe representar los datos que necesita el dominio para ejecutar la operación.
- Debe ser independiente de los DTO de `controller`.
- No debe contener detalles HTTP ni de persistencia.
- No debe contener lógica de negocio.

#### response/

Contiene los DTO que la capa `application` utiliza para recibir la información procedente de `domain`.

Reglas:

- Debe representar los datos devueltos por el dominio.
- Debe ser independiente de los DTO de `controller`.
- No debe contener detalles HTTP ni de persistencia.
- No debe contener lógica de negocio.

Los DTO de `domain` son DTO de transporte de la capa `application`. No sustituyen a los modelos de `domain`. El caso de uso los transforma en modelos antes de invocar los servicios del dominio y transforma los modelos devueltos en DTO de respuesta.

### 3.5. usecase/mapper/

Contiene los componentes encargados de transformar los datos entre las diferentes representaciones utilizadas por la capa `application`.

Responsabilidades:

- Transformar DTO de `controller` en DTO de `domain`.
- Transformar DTO de `domain` en DTO de `controller`.
- Transformar DTO de `domain` en modelos de `domain`.
- Transformar modelos de `domain` en DTO de `domain`.
- Centralizar las conversiones para evitar duplicar lógica de transformación.

Reglas:

- No deben contener lógica de negocio.
- No deben realizar operaciones de persistencia.
- No deben invocar servicios de `domain`.
- No deben acceder a la base de datos ni a servicios externos.
- Deben encargarse exclusivamente de las transformaciones de datos.
- Deben tener nombres descriptivos que indiquen el origen y el destino de la transformación.
- Se recomienda separar la transformación de frontera (`ControllerMapper`) de la transformación de dominio (`DomainMapper`).

Ejemplo conceptual:

```text
<Entidad>ControllerMapper
    DTO controller request  -> DTO domain request
    DTO domain response     -> DTO controller response

<Entidad>DomainMapper
    DTO domain request      -> modelo de domain
    modelo de domain        -> DTO domain response
```

### 3.6. module-implementation/

Contiene la implementación de la interfaz de módulo definida en `external/`.

Esta interfaz es el contrato que permite a otros módulos comunicarse con el módulo actual sin conocer sus detalles internos.

Reglas:

- Debe contener una implementación de la interfaz de módulo por cada interfaz definida en `external/`.
- El nombre de la implementación debe seguir la convención `<NombreModulo>ApiImpl`.
- Debe delegar la ejecución en los casos de uso de `usecase/impl/`.
- Debe transformar el contrato externo del módulo en DTO de `controller` de la capa `application` y viceversa.
- No debe contener lógica de negocio.
- No debe acceder directamente a `domain` ni a `persistence`. Toda operación debe pasar por un caso de uso.
- No debe exponer modelos de `domain` ni DTO internos a otros módulos.
- No debe gestionar detalles HTTP.
- Debe propagar las excepciones de `domain` de forma compatible con el contrato del módulo.
- Debe mantener la estabilidad del contrato público del módulo: los cambios internos no deben obligar a modificar a los módulos consumidores.

Si el contrato entre módulos necesita DTO propios, estos deben ubicarse en `external/dto/` y no dentro de `internal/application/`. De esta manera, otros módulos nunca dependen de tipos internos.

## 4. Flujo canónico de una operación

El flujo de una operación debe seguir esta dirección:

```text
Petición externa
    |
    v
controller (DTO HTTP)
    |
    | mapper de controller
    v
dto/controller/request
    |
    | UseCase.execute
    v
mapper ControllerMapper
    |
    v
dto/domain/request
    |
    | mapper DomainMapper
    v
modelo de domain
    |
    | servicio de domain (interfaz)
    v
modelo de domain
    |
    | mapper DomainMapper
    v
dto/domain/response
    |
    | mapper ControllerMapper
    v
dto/controller/response
    |
    v
controller
    |
    v
Respuesta externa
```

Reglas del flujo:

1. `controller` recibe la petición externa y construye el DTO de entrada de `controller`.
2. El caso de uso recibe ese DTO a través de `UseCase.execute`.
3. El caso de uso transforma el DTO de `controller` en DTO de `domain`.
4. El caso de uso transforma el DTO de `domain` en el modelo que espera el servicio de `domain`.
5. El caso de uso invoca el servicio de `domain` a través de su interfaz.
6. El caso de uso transforma el modelo devuelto en DTO de `domain`.
7. El caso de uso transforma el DTO de `domain` en DTO de salida de `controller`.
8. `controller` construye la respuesta externa.

El caso de uso nunca debe saltarse una de las transformaciones para pasar un modelo de `domain` a `controller` ni un DTO de `controller` directamente a un servicio de `domain`.

## 5. Flujo entre módulos

La comunicación entre módulos debe seguir este flujo:

```text
Módulo consumidor
    |
    v
external/<NombreModulo>Api          (interfaz pública)
    |
    v
module-implementation/<NombreModulo>ApiImpl
    |
    | transforma contrato externo <-> DTO de controller
    v
caso de uso de application
    |
    v
domain
```

Reglas:

- La interfaz de módulo se define en `external/`, al mismo nivel que `internal/`.
- La implementación se encuentra en `internal/application/module-implementation/`.
- El módulo consumidor solo conoce la interfaz y los DTO públicos de `external/`.
- La implementación de módulo no contiene reglas de negocio ni acceso directo a datos.
- Toda operación entre módulos debe ejecutarse a través de un caso de uso.
- No se deben compartir modelos de `domain` entre módulos.
- No se deben compartir DTO internos de `application` entre módulos.

## 6. Reglas arquitectónicas generales

Todos los desarrollos realizados sobre esta capa deben respetar los siguientes principios:

1. **Separación de responsabilidades:** `application` orquesta; `controller` comunica; `domain` decide; `persistence` almacena.
2. **Dirección de dependencias:** `controller` depende de `application`; `application` depende de `domain`; `domain` no conoce `application` ni `controller`.
3. **Independencia del dominio:** `application` no debe modificar ni duplicar las reglas de negocio de `domain`.
4. **Encapsulación:** los modelos de `domain` no deben salir de la capa `application`.
5. **Transformación centralizada:** todas las conversiones deben realizarse mediante los mappers de `usecase/mapper/`.
6. **Reutilización:** la interfaz global de casos de uso debe reutilizarse en todas las operaciones.
7. **Bajo acoplamiento:** los casos de uso deben depender de interfaces de `domain`, nunca de implementaciones concretas.
8. **Ausencia de detalles técnicos:** `application` no debe conocer HTTP, SQL, frameworks de persistencia ni protocolos externos.
9. **Consistencia:** todos los módulos deben seguir la misma estructura y las mismas convenciones de nombres.
10. **Independencia tecnológica:** las decisiones concretas de implementación deben adaptarse al lenguaje y framework del proyecto sin comprometer la arquitectura.

## 7. Relación con otras capas y skills

- **controller:** consume los casos de uso de `application`. No debe invocar directamente los servicios de `domain` cuando exista la capa `application`. Debe entregar y recibir DTO, nunca modelos de `domain`.
- **domain:** sigue siendo la fuente de modelos, servicios, repositorios y excepciones de negocio. `application` utiliza sus interfaces.
- **persistence:** no se ve afectada. `application` nunca accede directamente a ella.
- **external:** contiene la interfaz de módulo y, si existen, los DTO públicos del contrato entre módulos.
- **k-back-modules:** la capa `application` se añade dentro de `internal/`, junto a `controller`, `domain` y `persistence`.

Esta skill no redefine la estructura interna de `controller`, `domain` ni `persistence`. Cada una debe seguir su propia skill.

## 8. Comportamiento del agente

Cuando se invoque esta skill, el agente deberá:

1. Analizar la estructura actual del proyecto y del módulo.
2. Identificar la ubicación de `internal/application/` y las tecnologías utilizadas.
3. Comprobar si existe una estructura previa que deba respetarse o adaptarse.
4. Verificar la interfaz de módulo existente en `external/`.
5. Crear o ajustar `application/` sin modificar innecesariamente otras capas.
6. Definir o reutilizar la interfaz global `UseCase<IN, OUT>`.
7. Crear los DTO de `controller` y de `domain` necesarios antes de implementar los casos de uso.
8. Crear los mappers necesarios para las transformaciones.
9. Implementar los casos de uso respetando las dependencias hacia `domain`.
10. Implementar `module-implementation/` delegando siempre en casos de uso.
11. Evitar introducir dependencias o herramientas que no sean necesarias para el proyecto.
12. Mantener la coherencia con las convenciones y el estilo de programación existentes.

Si el proyecto ya dispone de una arquitectura equivalente con nombres diferentes, deberá analizar su correspondencia antes de realizar modificaciones.

## 9. Comprobación final

Al crear o revisar la capa `application`, verificar que:

- [ ] `application/` se encuentra dentro de `internal/`, al mismo nivel que `controller`, `domain` y `persistence`.
- [ ] Existe `usecase/interfaz/` con la interfaz global `UseCase<IN, OUT>`.
- [ ] Todas las implementaciones de `usecase/impl/` implementan la interfaz global.
- [ ] Existen `usecase/dto/controller/` y `usecase/dto/domain/` con sus DTO.
- [ ] Los DTO de `controller` no contienen modelos de `domain`.
- [ ] Los DTO de `domain` no contienen detalles HTTP ni de persistencia.
- [ ] Existe `usecase/mapper/` y centraliza las transformaciones.
- [ ] Los mappers no contienen lógica de negocio.
- [ ] Los casos de uso no contienen lógica de negocio ni acceso directo a datos.
- [ ] Los casos de uso invocan `domain` únicamente a través de sus interfaces.
- [ ] `module-implementation/` implementa la interfaz de `external/` y delega en casos de uso.
- [ ] `module-implementation/` no accede directamente a `domain` ni a `persistence`.
- [ ] No se exponen modelos de `domain` ni DTO internos fuera del módulo.
- [ ] La estructura y las convenciones son coherentes con el resto de módulos.

## 10. Restricciones y alcance

- Esta skill define exclusivamente la estructura y las responsabilidades de la capa `application`.
- No establece la estructura interna de `controller`, `domain` o `persistence`.
- No impone un lenguaje, framework ni tecnología concreta.
- No debe trasladar lógica de negocio desde `domain` hacia `application`.
- No debe introducir acceso directo a datos desde `application`.
- No debe duplicar DTO o mappers ya existentes sin una justificación clara.
- No debe modificar la interfaz pública de un módulo sin analizar el impacto en los módulos consumidores.

**Importante:** esta skill define la organización y las responsabilidades de la capa `application`, pero no la arquitectura interna de las capas `controller`, `domain` o `persistence`. Estas deben seguir sus propias reglas y skills.
