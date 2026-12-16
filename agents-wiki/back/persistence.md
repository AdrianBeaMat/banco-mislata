---
description: Estructura de carpetas de la capa persistence de un módulo del back
---

# Capa persistence

Estructura definida en la skill `k-back-persistence`:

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

- `dao/`: interfaces `<Entidad>Dao` con el contrato técnico de acceso a datos. El resto de capas las usa solo por sus interfaces, nunca por sus `impl`.
- `dao/impl/jpa|jdbc/`: implementación técnica real del DAO, en la tecnología elegida para el proyecto (una sola, la decide el usuario); la otra carpeta existe y queda vacía.
- `dao/entity/`: entidades `<Entidad>Entity`, la representación de la fila. En JPA llevan las anotaciones de mapeo; en JDBC representan la fila sin anotaciones. No salen de persistence.
- `repository/impl/`: implementa las interfaces de repositorio de `domain`, delega el acceso en los DAO y convierte con los mappers. No se especializa por tecnología.
- `repository/mapper/`: mappers `<Entidad>Mapper` que convierten entidad ↔ modelo de `domain`. Es el único lugar de la capa donde se hace esa conversión.
- Ni los DAO ni los mappers ni los `RepositoryImpl` contienen lógica de negocio: esa vive en `domain`.
