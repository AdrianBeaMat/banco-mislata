---
name: k-back-domain
description: Define la estructura y las responsabilidades de la capa domain en proyectos backend, organizando excepciones, modelos, interfaces de repositorio y servicios de negocio separados en interfaces e implementaciones (impl).
---

# K-Back-Service

## 1. Objetivo

Esta skill establece las reglas arquitectónicas y organizativas que deben seguir los agentes al desarrollar, modificar o mantener la capa `domain` de cualquier proyecto backend.

Su objetivo es conseguir una arquitectura limpia, organizada, mantenible y consistente, independientemente del lenguaje de programación, framework o tecnología utilizados.

La capa domain representa el núcleo de la aplicación y contiene la lógica de negocio, las entidades y las abstracciones necesarias para ejecutar las operaciones de la aplicación.

Debe ser una capa independiente, que no dependa de los detalles de implementación de otras capas.

Para conseguirlo, se debe aplicar el principio de inversión de dependencias, dando prioridad al dominio sobre las capas externas.

## 2. Estructura obligatoria

La capa `domain` debe organizarse en las siguientes carpetas:

text
domain/
│
├── exception/
│
├── model/
│
├── repository/
│
└── service/
    ├── interfaz de servicio 1
    │
    ├── interfaz de servicio N
    │
    └── impl/
        ├── implementación de servicio 1
        │
        └── implementación de servicio N


Cada carpeta tiene una responsabilidad independiente y debe respetarse esta separación.

Dentro de `service/`, las interfaces de los servicios se ubican en el nivel
superior de la carpeta y sus implementaciones en la subcarpeta `impl/`.

## 3. Responsabilidades de cada carpeta

### 3.1. exception/

Contiene todas las excepciones propias de la capa domain.

Estas excepciones representan errores relacionados con las reglas de negocio y las operaciones de la aplicación.

Reglas:

- Debe contener las excepciones específicas del dominio.
- Las excepciones deben representar situaciones de error relevantes para la lógica de negocio.
- Deben utilizarse para comunicar situaciones excepcionales que impidan completar correctamente una operación.
- Deben tener nombres descriptivos que permitan identificar claramente el problema.
- No deben depender de mecanismos específicos de gestión de excepciones de frameworks externos.
- Deben propagarse hacia las capas superiores para que puedan ser gestionadas adecuadamente.

Las excepciones de esta carpeta serán tratadas en la capa controller mediante el `GlobalExceptionHandler` o su equivalente según el framework utilizado.

No se debe trasladar la gestión HTTP de las excepciones a la capa domain, ya que esta no debe conocer los detalles de comunicación externa de la aplicación.

### 3.2. model/

Contiene los modelos y entidades que representan los conceptos principales del negocio.

Estos modelos constituyen la representación de los elementos sobre los que trabaja la aplicación.

Reglas:

- Debe contener las entidades y modelos propios del dominio.
- Cada entidad debe representar un concepto concreto del negocio.
- Debe incluir los atributos y comportamientos propios de cada entidad cuando corresponda.
- Debe mantener la coherencia y las reglas de integridad de los objetos del dominio.
- No debe contener DTO utilizados para la comunicación HTTP.
- No debe depender de las entidades específicas de la capa de persistencia.
- Debe evitar incorporar dependencias de frameworks externos cuando no sean necesarias.

Los modelos deben representar el negocio y no estar condicionados por la forma en la que se almacenan o transmiten los datos.

### 3.3. repository/

Contiene las interfaces de los repositorios que definen las operaciones de acceso a datos necesarias para el funcionamiento del dominio.

Esta organización aplica el principio de inversión de dependencias, haciendo que el dominio defina las abstracciones que necesita sin depender de las implementaciones concretas de persistencia.

Reglas:

- Debe contener las interfaces de los repositorios de la aplicación.
- Cada interfaz debe definir las operaciones de acceso a datos que necesiten los servicios del dominio.
- Debe utilizar los modelos del dominio como representación de los datos intercambiados cuando corresponda.
- No debe contener implementaciones concretas de los repositorios.
- No debe depender de tecnologías específicas de persistencia, bases de datos o frameworks.
- No debe contener consultas ni código de acceso directo a la base de datos.
- Sus interfaces deben responder a las necesidades reales de la lógica de negocio.

Las implementaciones de estas interfaces deben ubicarse en la capa `persistence`, que será la encargada de proporcionar los mecanismos concretos de acceso a datos.

De esta manera:

- `domain` define qué operaciones necesita realizar.
- `persistence` determina cómo se realizan esas operaciones.

El dominio nunca debe depender directamente de las implementaciones de persistencia.

### 3.4. service/

Contiene los servicios encargados de ejecutar y coordinar la lógica de negocio de la aplicación.

Es la carpeta donde se desarrollan las operaciones y funcionalidades principales del sistema.

Los servicios se organizan aplicando el principio de inversión de dependencias dentro de la propia carpeta:

- En el nivel superior de `service/` se definen las **interfaces de los servicios**, es decir, los contratos que exponen las operaciones de negocio de la aplicación.
- En la subcarpeta `impl/` se ubican las **clases que implementan** esas interfaces, que son las que contienen la lógica de negocio.

Ejemplo conceptual:

text
service/
│
├── ServicioNegocio            (interfaz: contrato de operaciones)
│
└── impl/
    └── ServicioNegocioImpl    (clase: lógica de negocio)


Reglas de las interfaces de servicio:

- Deben definir las operaciones de negocio de forma abstracta, sin detalles de implementación.
- Deben expresar las funcionalidades que la aplicación ofrece al exterior de la capa domain.
- No deben contener lógica de negocio, estados ni dependencias técnicas.
- Sus firmas deben utilizar los modelos del dominio como parámetros y valores de retorno.
- Deben responder a las necesidades reales de la lógica de negocio.
- Sus nombres deben ser descriptivos y no deben revelar detalles de implementación.

Reglas de la subcarpeta impl/:

- Debe contener las clases que implementan las interfaces de servicio definidas al nivel superior.
- Cada implementación debe corresponderse con una interfaz de servicio y seguir su contrato.
- Debe contener la lógica de negocio de la aplicación.
- Debe coordinar las operaciones necesarias para completar cada funcionalidad.
- Debe utilizar las interfaces de repositorio definidas en la propia capa domain cuando necesite acceder a los datos.
- Debe aplicar y garantizar el cumplimiento de las reglas de negocio.
- Debe utilizar los modelos del dominio para representar y trabajar con la información.
- Debe lanzar las excepciones correspondientes cuando se incumplan las reglas de negocio o se produzcan situaciones excepcionales.
- Debe evitar duplicar lógica de negocio entre diferentes implementaciones de servicios.
- Debe mantener una separación clara entre las operaciones del negocio y los detalles técnicos de infraestructura.

Reglas de dependencia entre interfaces e implementaciones:

- Las capas externas (por ejemplo, controller) deben depender de las interfaces de servicio, nunca de sus implementaciones.
- Las implementaciones deben inyectarse o exponerse siempre a través de su interfaz.
- El resto del dominio debe tratar a los servicios como abstracciones, sin conocer la clase concreta que los materializa.

Reglas adicionales:

- Los servicios no deben depender directamente de la capa controller.
- Los servicios no deben depender de las implementaciones de la capa persistence.
- Los servicios no deben gestionar peticiones HTTP ni construir respuestas HTTP.
- Los servicios no deben realizar operaciones directamente contra la base de datos.
- Deben trabajar mediante las interfaces de repositorio y las abstracciones disponibles en el dominio.
- Su organización interna debe adaptarse a las necesidades y convenciones del proyecto.

## 4. Reglas arquitectónicas generales

Todos los desarrollos realizados sobre esta capa deben respetar los siguientes principios:

1. **Inversión de dependencias:** el dominio define las interfaces que necesita y las capas externas proporcionan sus implementaciones.
2. **Independencia del dominio:** la capa domain no debe depender de las capas controller o persistence.
3. **Separación de responsabilidades:** cada carpeta y componente debe cumplir exclusivamente su función.
4. **Encapsulación del negocio:** las reglas de negocio deben permanecer dentro del dominio y no repartirse entre los controladores o la persistencia.
5. **Reutilización:** la lógica de negocio debe centralizarse en los servicios correspondientes para evitar duplicaciones.
6. **Bajo acoplamiento:** las diferentes partes del dominio deben mantener dependencias claras y justificadas.
7. **Consistencia:** todas las entidades, excepciones, repositorios y servicios deben seguir las mismas convenciones de organización.
8. **Independencia tecnológica:** las decisiones concretas de implementación deben adaptarse al lenguaje y framework del proyecto sin comprometer la independencia del dominio.

## 5. Principio de inversión de dependencias

La arquitectura debe garantizar que las capas externas dependan de las abstracciones definidas por el dominio y no al contrario.

La relación entre las capas debe seguir este planteamiento:

- `controller` utiliza las interfaces de servicio definidas en `domain/service` para ejecutar las operaciones solicitadas.
- `domain/service/impl` implementa esas interfaces con la lógica de negocio.
- `domain` define las interfaces de repositorio que necesita para acceder a los datos.
- `persistence` implementa las interfaces de repositorio definidas por `domain`.

Ejemplo conceptual:

text
controller/
    |
    | Utiliza
    v
service (interfaces)
    ^
    | Implementa
    |
service/impl/
    |
    | Utiliza
    v
repository (interfaces)
    ^
    | Implementa
    |
persistence/


Las dependencias deben dirigirse hacia el dominio, evitando que este conozca los detalles técnicos de las capas externas.

## 6. Comportamiento del agente

Cuando se invoque esta skill, el agente deberá:

1. Analizar la estructura actual del proyecto.
2. Identificar la ubicación de la capa domain y las tecnologías utilizadas.
3. Comprobar si existe una estructura previa que deba respetarse o adaptarse.
4. Aplicar la estructura definida en esta skill sin modificar innecesariamente otras capas.
5. Crear los componentes necesarios siguiendo las responsabilidades establecidas.
6. Definir las interfaces de repositorio dentro de domain y dejar sus implementaciones para la capa persistence.
7. Definir los servicios como interfaces en el nivel superior de `service/` y crear sus implementaciones en `service/impl/`, garantizando que el resto de capas dependa de las interfaces y no de las implementaciones.
8. Garantizar que los servicios utilicen las abstracciones del dominio y no dependan de implementaciones externas.
9. Evitar introducir dependencias o herramientas que no sean necesarias para el proyecto.
10. Mantener la coherencia con las convenciones y el estilo de programación existentes.

Si el proyecto ya dispone de una arquitectura equivalente con nombres diferentes, deberá analizar su correspondencia antes de realizar modificaciones.

**Importante:** esta skill define la organización y las responsabilidades de la capa domain, pero no establece la arquitectura interna de las capas controller o persistence. Estas deben seguir sus propias reglas y skills.