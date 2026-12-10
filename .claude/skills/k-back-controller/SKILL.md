---
name: k-back-controller
description: Define la estructura y las responsabilidades de la capa controller en proyectos backend, organizando excepciones, DTO, mappers y controllers que delegan en los casos de uso de la capa application. Se utiliza al crear o revisar la capa controller de un módulo.
---

# K-Back-Controller

## 1. Objetivo

Esta skill establece las reglas arquitectónicas y organizativas que deben seguir los agentes al desarrollar, modificar o mantener la capa `controller` de cualquier proyecto backend.

Su objetivo es conseguir una arquitectura limpia, organizada, mantenible y consistente, independientemente del lenguaje de programación, framework o tecnología utilizados.

La capa `controller` debe actuar como punto de entrada de las peticiones externas a la aplicación, evitando asumir responsabilidades propias de otras capas.

El `controller` no ejecuta lógica de negocio ni invoca directamente la capa `domain`. Toda operación se delega en la capa `application`, concretamente en los casos de uso de `application/usecase/`, que son los encargados de orquestar la operación y de comunicarse con `domain`.

La estructura interna de carpetas de `controller` no cambia respecto a versiones anteriores de esta skill. Lo que cambia es su dependencia: pasa a depender de `application` en lugar de `domain`.

## 2. Estructura obligatoria

La capa `controller` debe organizarse en las siguientes carpetas:

```text
controller/
│
├── excepciones/
│
├── dto/
│   ├── request/
│   └── response/
│
├── mappers/
│
└── controllers/
```

Cada carpeta tiene una responsabilidad independiente y debe respetarse esta separación.

La carpeta `controller/` se ubica dentro de `internal/`, al mismo nivel que `application/`, `domain/` y `persistence/`. El `controller` no debe contener subcarpetas de otras capas ni duplicar componentes ya existentes en `application/`.

## 3. Responsabilidades de cada carpeta

### 3.1. excepciones/

Contiene la gestión centralizada de las excepciones de la aplicación.

Reglas:

- Debe contener un `GlobalExceptionHandler` o su equivalente según el framework utilizado.
- Debe centralizar el tratamiento de las excepciones que puedan producirse durante la ejecución de las peticiones.
- Debe transformar las excepciones en respuestas HTTP adecuadas.
- Debe evitar que los controladores tengan que gestionar individualmente las excepciones globales.
- Debe mantener un formato de respuesta de error consistente.
- Debe tratar las excepciones de `domain` propagadas a través del caso de uso, sin que el controlador tenga que capturarlas ni traducirlas.

El `controller` no captura ni transforma excepciones de negocio de forma individual: las propaga al mecanismo global. Tampoco define excepciones de negocio, que pertenecen a `domain`.

No se deben duplicar mecanismos de gestión global de excepciones en distintos controladores.

### 3.2. dto/

Contiene los objetos de transferencia de datos (DTO) utilizados para la comunicación entre los clientes externos y la API.

Se divide obligatoriamente en dos subcarpetas:

#### request/

Contiene los DTO que representan los datos que recibe la aplicación.

Reglas:

- Cada DTO debe representar los datos necesarios para una operación concreta.
- Debe incluir únicamente los campos necesarios para la petición.
- Puede incorporar validaciones de entrada cuando la tecnología lo permita.
- No debe exponer ni referenciar entidades de `domain`.
- No debe referenciar DTO de `application` como parte de su estructura interna.

#### response/

Contiene los DTO que representan los datos que devuelve la aplicación.

Reglas:

- Cada DTO debe representar la información que se desea exponer al exterior.
- Debe incluir únicamente los campos necesarios para la respuesta.
- No debe devolver directamente entidades de `domain`.
- No debe incluir información interna que no deba exponerse mediante la API.
- No debe exponer DTO de `application` como contrato HTTP.

Los DTO de request y response deben mantenerse separados, incluso cuando inicialmente compartan los mismos atributos.

Los DTO de esta carpeta son el contrato HTTP del proyecto. Aunque coincidan en forma con los DTO de `application/usecase/dto/controller/`, son tipos distintos y no deben reutilizarse entre sí.

### 3.3. mappers/

Contiene los componentes encargados de transformar los objetos entre las diferentes representaciones utilizadas por la capa `controller`.

Responsabilidades:

- Transformar DTO de request de `controller` en DTO de request de `application/usecase/dto/controller/request`.
- Transformar DTO de response de `application/usecase/dto/controller/response` en DTO de response de `controller`.
- Centralizar las conversiones para evitar duplicar lógica de transformación.
- Mantener los controladores libres de conversiones manuales complejas.

Reglas:

- Los mappers no deben contener lógica de negocio.
- No deben realizar operaciones de persistencia.
- No deben invocar casos de uso ni servicios.
- No deben transformar modelos ni entidades de `domain`.
- No deben importar tipos de `domain` (`model`, `service`, `repository` ni `exception`).
- No deben transformar entre `usecase/dto/controller/` y `usecase/dto/domain/`: esa conversión pertenece a los mappers de `application`.
- Deben encargarse exclusivamente de las transformaciones de datos.
- Sus nombres deben indicar claramente la entidad o el caso de uso al que dan servicio.
- Su implementación debe adaptarse a las herramientas y convenciones del proyecto.

La frontera de transformación del `controller` es exclusivamente:

```text
dto/request (HTTP)                    <->  usecase/dto/controller/request
usecase/dto/controller/response       <->  dto/response (HTTP)
```

### 3.4. controllers/

Contiene los controladores encargados de gestionar las peticiones externas a la aplicación.

Responsabilidades:

- Definir los endpoints de la API.
- Recibir las peticiones HTTP.
- Recibir y validar los DTO de request.
- Invocar los casos de uso de `application/usecase/impl/` a través de la interfaz global `UseCase<IN, OUT>`, pasando el DTO de `usecase/dto/controller/request` y recibiendo el DTO de `usecase/dto/controller/response`. Los controladores nunca deben implementar directamente la lógica de negocio.
- Recibir los resultados de las operaciones.
- Utilizar los mappers para transformar los resultados en DTO de response.
- Devolver las respuestas HTTP correspondientes.

Reglas:

- Los controladores deben ser ligeros y tener responsabilidades limitadas.
- No deben contener lógica de negocio.
- No deben importar ni acceder directamente a la capa `domain`.
- No deben invocar servicios ni repositorios de `domain`.
- No deben acceder directamente a la capa de persistencia.
- No deben realizar consultas directamente a la base de datos.
- No deben instanciar casos de uso con `new` ni construirlos manualmente: deben recibirlos inyectados y depender de la abstracción.
- No deben implementar manualmente transformaciones complejas de objetos.
- Deben delegar las operaciones en la capa `application`.
- Deben mantener una separación clara entre la comunicación HTTP y la lógica interna de la aplicación.

Como la interfaz `UseCase<IN, OUT>` es genérica y compartida por todos los casos de uso, cada controlador debe recibir la implementación concreta que necesita identificada mediante el mecanismo que ofrezca el framework (calificador, nombre, clave de registro o equivalente). El controlador depende siempre del tipo `UseCase`, nunca de la clase `...UseCaseImpl`.

Ejemplo conceptual:

```text
CrearPedidoController
    UseCase<CrearPedidoControllerRequest, CrearPedidoControllerResponse> crearPedidoUseCase
```

## 4. Flujo canónico de una operación

El flujo de una petición gestionada por la capa `controller` debe seguir esta dirección:

```text
Petición HTTP
    |
    v
controllers/ (endpoint)
    |
    | binding + validación
    v
dto/request (HTTP)
    |
    | mapper de controller
    v
application/usecase/dto/controller/request
    |
    | UseCase.execute
    v
application (orquesta y transforma)
    |
    v
domain
    |
    v
application/usecase/dto/controller/response
    |
    | mapper de controller
    v
dto/response (HTTP)
    |
    v
Respuesta HTTP
```

Reglas del flujo:

1. `controller` recibe la petición externa y valida el DTO de request.
2. `controller` transforma el DTO de request en el DTO de entrada del caso de uso mediante su mapper.
3. `controller` invoca `UseCase.execute` con ese DTO.
4. El caso de uso orquesta la operación y se comunica con `domain`.
5. `controller` recibe el DTO de salida del caso de uso.
6. `controller` transforma ese DTO en el DTO de response mediante su mapper.
7. `controller` devuelve la respuesta HTTP.

El `controller` nunca debe saltarse el mapper para pasar un DTO de request directamente al caso de uso ni para devolver un DTO de `application` tal cual. Tampoco debe recibir ni manipular modelos de `domain` en ningún punto del flujo.

## 5. Reglas arquitectónicas generales

Todos los desarrollos realizados sobre esta capa deben respetar los siguientes principios:

1. **Separación de responsabilidades:** cada carpeta y componente debe cumplir exclusivamente su función. `controller` comunica; `application` orquesta; `domain` decide; `persistence` almacena.
2. **Dirección de dependencias:** `controller` depende de `application`; `application` depende de `domain`. El `controller` no conoce `domain` ni `persistence`.
3. **Bajo acoplamiento:** los controladores dependen de la interfaz `UseCase<IN, OUT>` y de los DTO de `application`, nunca de implementaciones concretas ni de detalles de persistencia.
4. **Encapsulación:** los modelos de `domain` no se exponen mediante la API; el `controller` solo maneja sus propios DTO y los DTO de `application`.
5. **Reutilización:** las transformaciones y la gestión de excepciones deben centralizarse para evitar duplicaciones.
6. **Consistencia:** todos los endpoints deben seguir las mismas convenciones de organización y comunicación.
7. **Independencia tecnológica:** las decisiones concretas de implementación deben adaptarse al lenguaje y framework del proyecto.

## 6. Relación con otras capas y skills

- **application:** es la única capa a la que el `controller` delega operaciones. Se consume a través de `usecase/interfaz/` y `usecase/impl/`, utilizando los DTO de `usecase/dto/controller/`. Se rige por `/k-back-application`.
- **domain:** contiene modelos, servicios, repositorios y excepciones de negocio. El `controller` no lo importa ni lo invoca; accede a él de forma indirecta a través de los casos de uso. Se rige por `/k-back-domain`.
- **persistence:** el `controller` nunca accede a ella. Se rige por `/k-back-persistence`.
- **k-back-modules:** define la ubicación de `controller/` dentro de `internal/`.

Esta skill no redefine la estructura interna de `application`, `domain` ni `persistence`. Cada una debe seguir su propia skill.

## 7. Comportamiento del agente

Cuando se invoque esta skill, el agente deberá:

1. Analizar la estructura actual del proyecto.
2. Identificar la ubicación de la capa `controller` y las tecnologías utilizadas.
3. Localizar `internal/application/usecase/` y verificar la interfaz global `UseCase<IN, OUT>`.
4. Comprobar si existe una estructura previa que deba respetarse o adaptarse.
5. Aplicar la estructura definida en esta skill sin modificar innecesariamente otras capas.
6. Crear los DTO de request y response propios del `controller`.
7. Crear los mappers de frontera HTTP antes de implementar los endpoints.
8. Implementar los controladores inyectando los casos de uso a través de `UseCase<IN, OUT>` y delegando toda la ejecución en `application`.
9. Crear o reutilizar los DTO de `usecase/dto/controller/` necesarios, sin duplicarlos en el `controller`.
10. Evitar introducir dependencias o herramientas que no sean necesarias para el proyecto.
11. Mantener la coherencia con las convenciones y el estilo de programación existentes.

Si el proyecto ya dispone de una arquitectura equivalente con nombres diferentes, deberá analizar su correspondencia antes de realizar modificaciones.

## 8. Comprobación final

Al crear o revisar la capa `controller`, verificar que:

- [ ] `controller/` contiene `excepciones/`, `dto/request/`, `dto/response/`, `mappers/` y `controllers/`.
- [ ] Existe un `GlobalExceptionHandler` o equivalente y centraliza el tratamiento de errores.
- [ ] El `GlobalExceptionHandler` cubre las excepciones de `domain` propagadas por los casos de uso.
- [ ] Los DTO de request y response son propios del `controller` y no referencian tipos de `domain`.
- [ ] Los DTO de `application` no se exponen directamente como contrato HTTP.
- [ ] Todos los endpoints invocan un caso de uso a través de `UseCase<IN, OUT>`.
- [ ] Ningún controlador importa `domain` ni `persistence`.
- [ ] Ningún controlador instancia casos de uso manualmente.
- [ ] Cada controlador tiene mappers para transformar request y response en ambas direcciones.
- [ ] Los mappers no contienen lógica de negocio, persistencia ni transformaciones de `domain`.
- [ ] Los controladores no contienen lógica de negocio, consultas ni acceso a datos.
- [ ] El flujo HTTP es consistente en todos los endpoints.

## 9. Restricciones y alcance

- Esta skill define exclusivamente la estructura y las responsabilidades de la capa `controller`.
- No establece la estructura interna de `application`, `domain` ni `persistence`. La de `application` se define en `/k-back-application`.
- No impone un lenguaje, framework ni tecnología concreta.
- No debe trasladar lógica de negocio desde `domain` hacia `controller`.
- No debe permitir que el `controller` invoque `domain` directamente, ni siquiera cuando la operación sea trivial.
- No debe duplicar DTO o mappers ya existentes en `application` sin una justificación clara.
- No debe definir excepciones de negocio, que pertenecen a `domain`.

**Importante:** esta skill define la organización y las responsabilidades de la capa `controller`, pero no establece la arquitectura interna de las capas `application`, `domain` ni `persistence`. Estas deben seguir sus propias reglas y skills.
