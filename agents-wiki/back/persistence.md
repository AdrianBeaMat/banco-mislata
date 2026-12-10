---
description: Estructura de carpetas de la capa persistence de un módulo del back
---

# Capa persistence

Estructura definida en la skill `k-back-persistence`:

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
