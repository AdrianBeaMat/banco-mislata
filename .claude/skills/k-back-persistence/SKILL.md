---
name: k-back-persistence
description: Define la estructura y las responsabilidades de la capa persistence en proyectos backend, organizando los DAO en las variantes JPA y JDBC (según la tecnología que elija el usuario) y las implementaciones de los repositorios definidos en domain. Se utiliza al crear o revisar la capa persistence de un módulo.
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
persistence/
│
├── DAO/
│   ├── TrabajadorDAO                  (interfaz)
│   │
│   └── impl/
│       ├── JPA/
│       │   └── TrabajadorDAOJpaImpl   (clase)
│       │
│       └── JDBC/
│           └── TrabajadorDAOJdbcImpl  (clase)
│
└── RepositoryImpl/
```

Cada carpeta tiene una responsabilidad independiente y debe respetarse esta separación.

Dentro de `DAO/`, las interfaces se sitúan directamente en la carpeta. Sus implementaciones se sitúan en `DAO/impl/JPA/` o en `DAO/impl/JDBC/`, según la tecnología elegida para el proyecto, siguiendo la convención de nombres `TrabajadorDAO` (interfaz), `TrabajadorDAOJpaImpl` (implementación JPA) y `TrabajadorDAOJdbcImpl` (implementación JDBC).

Reglas de la estructura:

- Las carpetas `DAO/impl/JPA/` y `DAO/impl/JDBC/` se crean siempre, aunque una de ellas permanezca vacía.
- El usuario elige una única tecnología por proyecto: `JPA` o `JDBC`.
- Únicamente se implementa la carpeta correspondiente a la tecnología elegida. La otra debe permanecer vacía.
- Nunca deben existir implementaciones duplicadas del mismo DAO en `JPA/` y en `JDBC/`.
- La carpeta no elegida no se elimina ni se renombra.
- `RepositoryImpl/` no se duplica ni se especializa por tecnología: utiliza siempre la interfaz del DAO.

## 3. Responsabilidades de cada carpeta

### 3.1. DAO/

La carpeta `DAO/` se organiza en dos partes:

- **Interfaz de DAO (en `DAO/`):** define el contrato de las operaciones técnicas de acceso a datos (consultas, inserciones, modificaciones y eliminaciones).
- **Implementación (en `DAO/impl/JPA/` o `DAO/impl/JDBC/`):** clases con sufijo `JpaImpl` o `JdbcImpl` (por ejemplo, `TrabajadorDAOJpaImpl`) que implementan la interfaz y contienen el código técnico real de acceso a la base de datos.

Cada interfaz de DAO debe tener exactamente una implementación, ubicada en la carpeta de la tecnología elegida, y el resto de capas debe utilizar los DAO únicamente a través de sus interfaces, nunca de sus clases `impl`.

Contiene las clases encargadas de interactuar directamente con la base de datos o las fuentes de almacenamiento utilizadas por la aplicación.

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
- Deben mantener la separación entre la interfaz (en `DAO/`) y su implementación (en `DAO/impl/<tecnología>/`).
- No deben implementarse en la carpeta de la tecnología que no haya elegido el usuario.

Características de cada variante de implementación:

- **`DAO/impl/JPA/`:** implementaciones basadas en el mapeo objeto-relacional. Pueden apoyarse en entidades, `EntityManager`, repositorios del framework o anotaciones de persistencia, y trabajar con los modelos propios de la tecnología.
- **`DAO/impl/JDBC/`:** implementaciones basadas en acceso directo mediante SQL y las clases estándar de conexión (`Connection`, `PreparedStatement`, `ResultSet`, etc.), sin frameworks de mapeo objeto-relacional.

Los DAO pueden trabajar con las representaciones de datos propias de la tecnología de persistencia utilizada.

Su implementación debe adaptarse a las necesidades del proyecto, sin imponer una tecnología distinta de la elegida por el usuario.

### 3.2. Selección de la tecnología (JPA o JDBC)

La elección entre JPA y JDBC es una decisión única por proyecto:

- La toma siempre el usuario, a través de la pregunta lanzada por el subagente definido en `subagents/preguntar-tecnologia.md`.
- Se aplica a todos los módulos y a todas las capas `persistence` del proyecto.
- El agente no debe deducirla, asumirla ni cambiarla por iniciativa propia.
- Aunque la decisión sea única, la skill debe volver a preguntarla cada vez que se invoque.
- Una vez elegida, la carpeta de la otra tecnología permanece vacía y sin configuración específica.

### 3.3. RepositoryImpl/

Contiene las implementaciones concretas de las interfaces de repositorio definidas en la capa `domain`.

Su función es conectar las necesidades de acceso a datos definidas por el dominio con los mecanismos técnicos proporcionados por los DAO.

Responsabilidades:

- Implementar las interfaces de repositorio declaradas en `domain`.
- Proporcionar una implementación concreta para cada operación definida en dichas interfaces.
- Utilizar los DAO para ejecutar las operaciones necesarias contra la base de datos.
- Adaptar los datos obtenidos mediante los DAO a los modelos esperados por el dominio cuando sea necesario.
- Transformar los modelos del dominio a las representaciones utilizadas por la persistencia cuando corresponda.
- Devolver los resultados de las operaciones siguiendo los contratos definidos por las interfaces de repositorio.

Reglas:

- Cada implementación debe corresponder a una interfaz de repositorio definida en `domain`.
- Deben respetar los contratos y las operaciones establecidas por dichas interfaces.
- Deben utilizar los DAO para realizar las operaciones de acceso a datos.
- No deben contener lógica de negocio.
- No deben implementar operaciones que no estén justificadas por las necesidades del dominio o los requisitos técnicos de persistencia.
- No deben depender de la capa controller.
- No deben modificar las reglas de negocio definidas en domain.
- Deben mantener una separación clara entre las operaciones del dominio y los detalles técnicos de persistencia.
- No deben especializarse ni duplicarse por tecnología: son independientes de JPA o JDBC.

Las implementaciones de repositorio deben actuar como intermediarias entre los servicios del dominio y los DAO.

## 4. Reglas arquitectónicas generales

Todos los desarrollos realizados sobre esta capa deben respetar los siguientes principios:

1. **Inversión de dependencias:** las interfaces de repositorio pertenecen a domain y sus implementaciones concretas pertenecen a persistence.
2. **Separación de responsabilidades:** los DAO se encargan del acceso directo a los datos, mientras que los RepositoryImpl implementan los contratos definidos por el dominio. Dentro de DAO, las interfaces se sitúan en `DAO/` y sus implementaciones en `DAO/impl/JPA/` o `DAO/impl/JDBC/`, nunca en ambas.
3. **Independencia del dominio:** la capa domain no debe depender de las implementaciones ni de las tecnologías específicas de persistence.
4. **Ausencia de lógica de negocio:** las reglas de negocio deben permanecer en domain y no trasladarse a los DAO o a los RepositoryImpl.
5. **Encapsulación de la persistencia:** los detalles técnicos de acceso a datos deben permanecer dentro de esta capa.
6. **Reutilización:** las operaciones de acceso a datos deben organizarse para evitar duplicaciones innecesarias.
7. **Bajo acoplamiento:** las implementaciones deben depender de las abstracciones del dominio y mantener una separación clara respecto al resto de capas.
8. **Independencia tecnológica:** la arquitectura debe poder adaptarse a diferentes bases de datos, frameworks y tecnologías de persistencia sin modificar las reglas de negocio.
9. **Elección explícita:** la tecnología de implementación de los DAO (JPA o JDBC) la decide siempre el usuario, nunca el agente.

## 5. Relación entre domain y persistence

La comunicación entre ambas capas debe respetar el principio de inversión de dependencias.

La organización debe seguir este planteamiento:

- `domain` define las interfaces de repositorio que necesita para ejecutar las operaciones de negocio.
- `persistence` implementa dichas interfaces mediante la carpeta `RepositoryImpl`.
- `RepositoryImpl` utiliza los DAO para ejecutar las operaciones directamente contra la base de datos.
- Los DAO devuelven los resultados de las operaciones para que `RepositoryImpl` los adapte al contrato definido por domain cuando sea necesario.

Ejemplo conceptual:

```text
domain/
│
└── repository/
    │
    └── TrabajadorRepository (interfaz)
              ^
              │ Implementa
              │
persistence/  │
│             │
├── RepositoryImpl/
│   └── TrabajadorRepositoryImpl
│             │
│             │ Utiliza
│             v
├── DAO/
│   └── TrabajadorDAO (interfaz)
│             │
│             │ Implementa
│             v
│   └── impl/
│       ├── JPA/
│       │   └── TrabajadorDAOJpaImpl
│       │         │
│       │         │ Accede a
│       │         v
│       │    BASE DE DATOS
│       │
│       └── JDBC/          (vacía si la tecnología elegida es JPA)
│
└── ...
```

El flujo de acceso a datos debe seguir esta dirección:

1. Un servicio de `domain` necesita realizar una operación de acceso a datos.
2. Utiliza la interfaz de repositorio definida en su propia capa.
3. La implementación correspondiente de `RepositoryImpl` recibe la operación.
4. `RepositoryImpl` utiliza la interfaz del DAO correspondiente (en `DAO/`).
5. La implementación del DAO (en `DAO/impl/JPA/` o `DAO/impl/JDBC/`, según la tecnología elegida) ejecuta la operación directamente contra la base de datos.
6. El resultado vuelve a través de `RepositoryImpl` hasta el servicio de domain.

La capa domain no debe conocer cómo se ejecutan internamente las operaciones de persistencia.

## 6. Comportamiento del agente

Cuando se invoque esta skill, el agente deberá:

1. **Antes de analizar o modificar nada**, lanzar el subagente definido en `subagents/preguntar-tecnologia.md` para que formule la pregunta sobre la tecnología de persistencia (`JPA` o `JDBC`) y presentarla al usuario tal cual, sin modificarla.
2. Esperar la respuesta del usuario. No continuar hasta conocer la tecnología elegida.
3. Analizar la estructura actual del proyecto.
4. Identificar la ubicación de la capa persistence y comprobar si ya existe una implementación previa de los DAO.
5. Comprobar las interfaces de repositorio existentes en la capa domain.
6. Aplicar la estructura definida en esta skill sin modificar innecesariamente otras capas.
7. Crear los DAO necesarios definiendo su interfaz en `DAO/` y su implementación en `DAO/impl/<tecnología elegida>/`, siguiendo las responsabilidades establecidas.
8. Crear las carpetas `DAO/impl/JPA/` y `DAO/impl/JDBC/` si no existen, dejando vacía la que no corresponda a la tecnología elegida.
9. Implementar en `RepositoryImpl` las interfaces de repositorio definidas en domain.
10. Garantizar que las implementaciones utilicen los DAO para realizar las operaciones de acceso a datos.
11. Evitar introducir lógica de negocio en los DAO o en los RepositoryImpl.
12. Evitar introducir dependencias o herramientas que no sean necesarias para el proyecto.
13. Mantener la coherencia con las convenciones y el estilo de programación existentes.

Si durante la ejecución se trabaja sobre varios módulos del mismo proyecto, la tecnología elegida se mantiene para todos ellos y no se vuelve a preguntar dentro de la misma invocación.

Si el proyecto ya dispone de una arquitectura equivalente con nombres diferentes, deberá analizar su correspondencia antes de realizar modificaciones.

**Sobre la pregunta al usuario:** el subagente devuelve la pregunta ya formulada junto con sus opciones. Si el subagente puede interactuar directamente con el usuario, la realizará él mismo; si no, el agente principal deberá trasladarla al usuario sin alterar su contenido. En ningún caso el agente puede elegir JPA o JDBC por su cuenta.

## 7. Comprobación final

Al crear o revisar la capa persistence, verificar que:

- [ ] Existen las carpetas `DAO/`, `DAO/impl/JPA/`, `DAO/impl/JDBC/` y `RepositoryImpl/`.
- [ ] Las interfaces de DAO están directamente en `DAO/`.
- [ ] Solo la carpeta `impl` de la tecnología elegida contiene implementaciones.
- [ ] La carpeta `impl` de la tecnología no elegida existe y está vacía.
- [ ] Cada interfaz de DAO tiene exactamente una implementación en todo el proyecto.
- [ ] Las implementaciones siguen la convención `TrabajadorDAOJpaImpl` o `TrabajadorDAOJdbcImpl`.
- [ ] Ninguna clase de `RepositoryImpl` importa o instancia clases `impl` de los DAO; trabajan con las interfaces.
- [ ] Los DAO no contienen lógica de negocio ni dependen de `controller` o de los servicios de `domain`.
- [ ] Los `RepositoryImpl` implementan las interfaces definidas en `domain` y delegan el acceso a datos en los DAO.
- [ ] `RepositoryImpl` no está duplicado ni especializado por tecnología.
- [ ] La tecnología utilizada coincide con la respuesta del usuario.

## 8. Restricciones y alcance

- Esta skill define exclusivamente la estructura y las responsabilidades de la capa persistence.
- No establece la arquitectura interna de las capas domain o controller. Estas deben seguir sus propias reglas y skills.
- No impone un lenguaje, framework ni tecnología concreta más allá de la elección JPA/JDBC indicada por el usuario.
- No debe elegir la tecnología de persistencia sin preguntar al usuario.
- No debe implementar el mismo DAO en las carpetas `JPA/` y `JDBC/`.
- No debe eliminar, renombrar ni poblar la carpeta de la tecnología no elegida.
- No debe trasladar lógica de negocio hacia persistence.
- No debe permitir que otras capas accedan a los DAO a través de sus implementaciones concretas.

**Importante:** esta skill define la organización y las responsabilidades de la capa persistence, pero no establece la arquitectura interna de las capas domain o controller. Estas deben seguir sus propias reglas y skills.
