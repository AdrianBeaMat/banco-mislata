---
name: k-back-persistence
description: Define la estructura y las responsabilidades de la capa persistence en proyectos backend, organizando los DAO (interfaces, implementaciones jpa/jdbc y entidades) y las implementaciones de los repositorios definidos en domain con sus mappers entidad-modelo. Se utiliza al crear o revisar la capa persistence de un módulo.
---

# K-Back-Persistence

## 1. Objetivo

Esta skill establece las reglas arquitectónicas y organizativas que deben seguir los agentes al desarrollar, modificar o mantener la capa `persistence` de cualquier proyecto backend.

Su objetivo es conseguir una arquitectura limpia, organizada, mantenible y consistente, independientemente del lenguaje de programación, framework, tecnología de persistencia o sistema gestor de bases de datos utilizados.

La capa persistence es la encargada de implementar los mecanismos técnicos necesarios para almacenar, consultar, modificar y eliminar información en las fuentes de datos de la aplicación.

Debe actuar como una capa de infraestructura que proporciona las implementaciones necesarias para satisfacer las necesidades definidas por el dominio.

Para ello, debe respetar el principio de inversión de dependencias: las interfaces de repositorio se definen en `domain`, mientras que sus implementaciones concretas se encuentran en `persistence`.

La implementación técnica de los DAO se especializa en **JPA** o **JDBC**. La tecnología se elige una sola vez por proyecto y siempre la decide el usuario, nunca el agente por su cuenta.

## 2. Estructura obligatoria

La capa `persistence` debe organizarse en las siguientes carpetas:

```text
persistence/                      acceso a los datos
│
├── repository/
│   ├── impl/
│   │   └── BookRepositoryImpl    (clase)
│   │
│   └── mapper/
│       └── BookMapper            (clase)
│
└── dao/
    ├── BookDao                   (interfaz)
    │
    ├── impl/
    │   ├── jpa/
    │   │   └── BookDaoJpaImpl    (clase)
    │   │
    │   └── jdbc/
    │       └── BookDaoJdbcImpl   (clase)
    │
    └── entity/
        ├── BookEntity            (clase)
        ├── AuthorEntity          (clase)
        └── PublisherEntity       (clase)
```

Cada carpeta tiene una responsabilidad independiente y debe respetarse esta separación.

Dentro de `dao/`, las interfaces se sitúan directamente en la carpeta. Sus implementaciones se sitúan en `dao/impl/jpa/` o en `dao/impl/jdbc/`, según la tecnología elegida para el proyecto, siguiendo la convención de nombres `BookDao` (interfaz), `BookDaoJpaImpl` (implementación jpa) y `BookDaoJdbcImpl` (implementación jdbc).

Las entidades de persistencia se sitúan en `dao/entity/` siguiendo la convención `BookEntity`, y el mapeo entre entidad y modelo de dominio se sitúa en `repository/mapper/` siguiendo la convención `BookMapper`.

Reglas de la estructura:

- Las carpetas `dao/impl/jpa/` y `dao/impl/jdbc/` se crean siempre, aunque una de ellas permanezca vacía.
- El usuario elige una única tecnología por proyecto: `jpa` o `jdbc`.
- Únicamente se implementa la carpeta correspondiente a la tecnología elegida. La otra debe permanecer vacía.
- Nunca deben existir implementaciones duplicadas del mismo DAO en `jpa/` y en `jdbc/`.
- La carpeta no elegida no se elimina ni se renombra.
- `repository/` no se duplica ni se especializa por tecnología: utiliza siempre la interfaz del DAO.
- Las entidades viven únicamente en `dao/entity/` y no salen de la capa persistence.
- La conversión entre entidad y modelo de dominio se realiza únicamente en `repository/mapper/`.

## 3. Responsabilidades de cada carpeta

### 3.1. dao/

La carpeta `dao/` se organiza en tres partes:

- **Interfaz de DAO (en `dao/`):** define el contrato de las operaciones técnicas de acceso a datos (consultas, inserciones, modificaciones y eliminaciones).
- **Implementación (en `dao/impl/jpa/` o `dao/impl/jdbc/`):** clases con sufijo `JpaImpl` o `JdbcImpl` (por ejemplo, `BookDaoJpaImpl`) que implementan la interfaz y contienen el código técnico real de acceso a la base de datos.
- **Entidades (en `dao/entity/`):** clases con sufijo `Entity` (por ejemplo, `BookEntity`) que representan la fila de la tabla y son el formato con el que los DAO leen y escriben datos.

Cada interfaz de DAO debe tener exactamente una implementación, ubicada en la carpeta de la tecnología elegida, y el resto de capas debe utilizar los DAO únicamente a través de sus interfaces, nunca de sus clases `impl`.

Los DAO (Data Access Objects) se encargan de ejecutar las operaciones técnicas necesarias para acceder a los datos.

Responsabilidades:

- Ejecutar consultas y operaciones directamente contra la base de datos.
- Realizar operaciones de inserción, consulta, modificación y eliminación de registros.
- Gestionar la comunicación con la tecnología de persistencia utilizada.
- Ejecutar las consultas necesarias para recuperar la información solicitada.
- Adaptar las operaciones de acceso a datos a las características del sistema gestor de bases de datos utilizado.

Reglas:

- Deben encargarse exclusivamente del acceso técnico a los datos.
- No deben contener lógica de negocio.
- No deben depender de la capa controller.
- No deben invocar directamente los servicios de la capa domain.
- Deben utilizar las herramientas y tecnologías de persistencia correspondientes al proyecto.
- Deben mantener las operaciones de acceso a datos organizadas y reutilizables.
- Deben evitar duplicar consultas y operaciones de acceso a datos innecesariamente.
- Deben mantener la separación entre la interfaz (en `dao/`), su implementación (en `dao/impl/<tecnología>/`) y sus entidades (en `dao/entity/`).
- No deben implementarse en la carpeta de la tecnología que no haya elegido el usuario.

Características de cada variante de implementación:

- **`dao/impl/jpa/`:** implementaciones basadas en el mapeo objeto-relacional. Se apoyan en las entidades de `dao/entity/` anotadas según la tecnología, el `EntityManager`, los repositorios del framework o las anotaciones de persistencia.
- **`dao/impl/jdbc/`:** implementaciones basadas en acceso directo mediante SQL y las clases estándar de conexión (`Connection`, `PreparedStatement`, `ResultSet`, etc.), sin frameworks de mapeo objeto-relacional. Las entidades de `dao/entity/` representan entonces la fila leída o escrita, sin anotaciones de mapeo.

Los DAO trabajan con las entidades de `dao/entity/` como representación de datos propia de la persistencia.

Su implementación debe adaptarse a las necesidades del proyecto, sin imponer una tecnología distinta de la elegida por el usuario.

### 3.2. dao/entity/

Contiene las entidades de persistencia, una por tabla o fuente de datos que gestiona el módulo.

Responsabilidades:

- Representar la fila de la tabla correspondiente, con sus columnas como campos.
- Servir de formato de entrada y salida de las operaciones de los DAO.
- En la variante jpa, llevar las anotaciones de mapeo objeto-relacional de la tecnología.
- En la variante jdbc, representar la fila sin anotaciones de mapeo.

Reglas:

- Solo las utilizan los DAO y los mappers de `repository/mapper/`.
- No salen de la capa persistence: ninguna otra capa las importa ni las recibe.
- No contienen lógica de negocio.
- Siguen la convención de nombres `<Entidad>Entity` (por ejemplo, `BookEntity`).

### 3.3. Selección de la tecnología (JPA o JDBC)

La elección entre JPA y JDBC es una decisión única por proyecto:

- La toma siempre el usuario, a través de la pregunta lanzada por el subagente definido en `subagents/preguntar-tecnologia.md`.
- Se aplica a todos los módulos y a todas las capas `persistence` del proyecto.
- El agente no debe deducirla, asumirla ni cambiarla por iniciativa propia.
- Aunque la decisión sea única, la skill debe volver a preguntarla cada vez que se invoque.
- Una vez elegida, la carpeta de la otra tecnología permanece vacía y sin configuración específica.

### 3.4. repository/

La carpeta `repository/` se organiza en dos partes:

- **Implementaciones de repositorio (en `repository/impl/`):** clases con sufijo `RepositoryImpl` (por ejemplo, `BookRepositoryImpl`) que implementan las interfaces de repositorio definidas en la capa `domain`.
- **Mappers (en `repository/mapper/`):** clases con sufijo `Mapper` (por ejemplo, `BookMapper`) que convierten entre las entidades de `dao/entity/` y los modelos de `domain`.

Su función es conectar las necesidades de acceso a datos definidas por el dominio con los mecanismos técnicos proporcionados por los DAO.

#### repository/impl/

Responsabilidades:

- Implementar las interfaces de repositorio declaradas en `domain`.
- Proporcionar una implementación concreta para cada operación definida en dichas interfaces.
- Utilizar los DAO para ejecutar las operaciones necesarias contra la base de datos.
- Utilizar los mappers para convertir entre entidades y modelos de dominio.
- Devolver los resultados de las operaciones siguiendo los contratos definidos por las interfaces de repositorio.

Reglas:

- Cada implementación debe corresponder a una interfaz de repositorio definida en `domain`.
- Deben respetar los contratos y las operaciones establecidas por dichas interfaces.
- Deben utilizar los DAO a través de sus interfaces para realizar las operaciones de acceso a datos.
- Deben utilizar los mappers de `repository/mapper/` para toda conversión entre entidad y modelo.
- No deben contener lógica de negocio.
- No deben implementar operaciones que no estén justificadas por las necesidades del dominio o los requisitos técnicos de persistencia.
- No deben depender de la capa controller.
- No deben modificar las reglas de negocio definidas en domain.
- No deben exponer entidades de `dao/entity/` fuera de la capa persistence.
- No deben especializarse ni duplicarse por tecnología: son independientes de JPA y JDBC.

Las implementaciones de repositorio deben actuar como intermediarias entre los servicios del dominio y los DAO.

#### repository/mapper/

Responsabilidades:

- Convertir las entidades de `dao/entity/` a los modelos de `domain` (entidad → modelo).
- Convertir los modelos de `domain` a las entidades de `dao/entity/` (modelo → entidad).
- Centralizar en un único lugar toda la conversión entre entidad y modelo de la capa.

Reglas:

- Cada mapper debe corresponder a una entidad y a su modelo de dominio asociado.
- Siguen la convención de nombres `<Entidad>Mapper` (por ejemplo, `BookMapper`).
- Solo realizan conversión de datos: no consultan la base de datos ni invocan DAO.
- No contienen lógica de negocio.
- No dependen de la capa controller.
- Sus tipos de entrada y salida son únicamente entidades y modelos de dominio.

## 4. Reglas arquitectónicas generales

Todos los desarrollos realizados sobre esta capa deben respetar los siguientes principios:

1. **Inversión de dependencias:** las interfaces de repositorio pertenecen a domain y sus implementaciones concretas pertenecen a persistence.
2. **Separación de responsabilidades:** los DAO se encargan del acceso directo a los datos con sus entidades, los mappers de la conversión entidad-modelo y los RepositoryImpl de implementar los contratos definidos por el dominio. Dentro de dao, las interfaces se sitúan en `dao/` y sus implementaciones en `dao/impl/jpa/` o `dao/impl/jdbc/`, nunca en ambas.
3. **Independencia del dominio:** la capa domain no debe depender de las implementaciones ni de las tecnologías específicas de persistence.
4. **Ausencia de lógica de negocio:** las reglas de negocio deben permanecer en domain y no trasladarse a los DAO, los mappers o los RepositoryImpl.
5. **Encapsulación de la persistencia:** los detalles técnicos de acceso a datos y las entidades de `dao/entity/` deben permanecer dentro de esta capa.
6. **Reutilización:** las operaciones de acceso a datos y las conversiones deben organizarse para evitar duplicaciones innecesarias.
7. **Bajo acoplamiento:** las implementaciones deben depender de las abstracciones del dominio y mantener una separación clara respecto al resto de capas.
8. **Independencia tecnológica:** la arquitectura debe poder adaptarse a diferentes bases de datos, frameworks y tecnologías de persistencia sin modificar las reglas de negocio.
9. **Elección explícita:** la tecnología de implementación de los DAO (JPA o JDBC) la decide siempre el usuario, nunca el agente.

## 5. Relación entre domain y persistence

La comunicación entre ambas capas debe respetar el principio de inversión de dependencias.

La organización debe seguir este planteamiento:

- `domain` define las interfaces de repositorio que necesita para ejecutar las operaciones de negocio.
- `persistence` implementa dichas interfaces mediante `repository/impl/`.
- `repository/impl/` utiliza los DAO para ejecutar las operaciones directamente contra la base de datos.
- Los DAO trabajan con las entidades de `dao/entity/` y devuelven sus resultados en ese formato.
- `repository/impl/` se apoya en los mappers de `repository/mapper/` para adaptar entidades y modelos al contrato definido por domain.

Ejemplo conceptual:

```text
domain/
│
└── repository/
    │
    └── BookRepository (interfaz)
              ^
              │ Implementa
              │
persistence/  │
│             │
├── repository/
│   ├── impl/
│   │   └── BookRepositoryImpl
│   │         │
│   │         │ Utiliza
│   │         v
│   └── mapper/
│       └── BookMapper (entidad ↔ modelo)
│
├── dao/
│   ├── BookDao (interfaz)
│   │     ▲
│   │     │ Utiliza (también BookRepositoryImpl)
│   │     │
│   │     │ Implementa
│   │     v
│   ├── impl/
│   │   ├── jpa/
│   │   │   └── BookDaoJpaImpl
│   │   │         │
│   │   │         │ Trabaja con
│   │   │         v
│   │   │    dao/entity/BookEntity ──► BASE DE DATOS
│   │   │
│   │   └── jdbc/          (vacía si la tecnología elegida es jpa)
│   │
│   └── entity/
│       └── BookEntity
│
└── ...
```

El flujo de acceso a datos debe seguir esta dirección:

1. Un servicio de `domain` necesita realizar una operación de acceso a datos.
2. Utiliza la interfaz de repositorio definida en su propia capa.
3. La implementación correspondiente de `repository/impl/` recibe la operación.
4. `repository/impl/` utiliza la interfaz del DAO correspondiente (en `dao/`) y el mapper correspondiente (en `repository/mapper/`).
5. La implementación del DAO (en `dao/impl/jpa/` o `dao/impl/jdbc/`, según la tecnología elegida) ejecuta la operación directamente contra la base de datos y trabaja con las entidades de `dao/entity/`.
6. El mapper convierte las entidades en modelos de `domain`, o los modelos en entidades cuando la operación es de escritura.
7. El resultado vuelve a través de `repository/impl/` hasta el servicio de domain.

La capa domain no debe conocer cómo se ejecutan internamente las operaciones de persistencia, ni recibir nunca entidades de `dao/entity/`.

## 6. Comportamiento del agente

Cuando se invoque esta skill, el agente deberá:

1. **Antes de analizar o modificar nada**, lanzar el subagente definido en `subagents/preguntar-tecnologia.md` para que formule la pregunta sobre la tecnología de persistencia (`jpa` o `jdbc`) y presentarla al usuario tal cual, sin modificarla.
2. Esperar la respuesta del usuario. No continuar hasta conocer la tecnología elegida.
3. Analizar la estructura actual del proyecto.
4. Identificar la ubicación de la capa persistence y comprobar si ya existe una implementación previa de los DAO.
5. Comprobar las interfaces de repositorio existentes en la capa domain.
6. Aplicar la estructura definida en esta skill sin modificar innecesariamente otras capas.
7. Crear los DAO necesarios definiendo su interfaz en `dao/`, sus entidades en `dao/entity/` y su implementación en `dao/impl/<tecnología elegida>/`, siguiendo las responsabilidades establecidas.
8. Crear las carpetas `dao/impl/jpa/` y `dao/impl/jdbc/` si no existen, dejando vacía la que no corresponda a la tecnología elegida.
9. Crear los mappers necesarios en `repository/mapper/` para convertir entre entidades y modelos de domain.
10. Implementar en `repository/impl/` las interfaces de repositorio definidas en domain.
11. Garantizar que las implementaciones utilicen los DAO a través de sus interfaces y los mappers para las conversiones.
12. Evitar introducir lógica de negocio en los DAO, los mappers o los RepositoryImpl.
13. Evitar introducir dependencias o herramientas que no sean necesarias para el proyecto.
14. Mantener la coherencia con las convenciones y el estilo de programación existentes.

Si durante la ejecución se trabaja sobre varios módulos del mismo proyecto, la tecnología elegida se mantiene para todos ellos y no se vuelve a preguntar dentro de la misma invocación.

Si el proyecto ya dispone de una arquitectura equivalente con nombres diferentes, deberá analizar su correspondencia antes de realizar modificaciones.

**Sobre la pregunta al usuario:** el subagente devuelve la pregunta ya formulada junto con sus opciones. Si el subagente puede interactuar directamente con el usuario, la realizará él mismo; si no, el agente principal deberá trasladarla al usuario sin alterar su contenido. En ningún caso el agente puede elegir JPA o JDBC por su cuenta.

## 7. Comprobación final

Al crear o revisar la capa persistence, verificar que:

- [ ] Existen las carpetas `dao/`, `dao/impl/jpa/`, `dao/impl/jdbc/`, `dao/entity/`, `repository/impl/` y `repository/mapper/`.
- [ ] Las interfaces de DAO están directamente en `dao/`.
- [ ] Solo la carpeta `impl` de la tecnología elegida contiene implementaciones.
- [ ] La carpeta `impl` de la tecnología no elegida existe y está vacía.
- [ ] Cada interfaz de DAO tiene exactamente una implementación en todo el proyecto.
- [ ] Las implementaciones siguen la convención `BookDaoJpaImpl` o `BookDaoJdbcImpl`.
- [ ] Las entidades están en `dao/entity/` y siguen la convención `BookEntity`.
- [ ] Ninguna entidad de `dao/entity/` se expone fuera de la capa persistence.
- [ ] La conversión entidad ↔ modelo se realiza solo en `repository/mapper/` y sigue la convención `BookMapper`.
- [ ] Ninguna clase de `repository/impl/` importa o instancia clases `impl` de los DAO; trabajan con las interfaces.
- [ ] Los DAO no contienen lógica de negocio ni dependen de `controller` o de los servicios de `domain`.
- [ ] Los `RepositoryImpl` implementan las interfaces definidas en `domain` y delegan el acceso a datos en los DAO.
- [ ] `repository/` no está duplicado ni especializado por tecnología.
- [ ] La tecnología utilizada coincide con la respuesta del usuario.

## 8. Restricciones y alcance

- Esta skill define exclusivamente la estructura y las responsabilidades de la capa persistence.
- No establece la arquitectura interna de las capas domain o controller. Estas deben seguir sus propias reglas y skills.
- No impone un lenguaje, framework ni tecnología concreta más allá de la elección JPA/JDBC indicada por el usuario.
- No debe elegir la tecnología de persistencia sin preguntar al usuario.
- No debe implementar el mismo DAO en las carpetas `jpa/` y `jdbc/`.
- No debe eliminar, renombrar ni poblar la carpeta de la tecnología no elegida.
- No debe trasladar lógica de negocio hacia persistence.
- No debe permitir que otras capas accedan a los DAO a través de sus implementaciones concretas.
- No debe permitir que las entidades de `dao/entity/` salgan de la capa persistence.
- No debe realizar conversiones entre entidad y modelo fuera de `repository/mapper/`.

**Importante:** esta skill define la organización y las responsabilidades de la capa persistence, pero no establece la arquitectura interna de las capas domain o controller. Estas deben seguir sus propias reglas y skills.
