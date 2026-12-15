---
description: Cómo se registra y entra cada usuario y cómo se bloquea y desbloquea
---

# Acceso y bloqueo

## Cliente

El cliente se registra él mismo como particular, con su nombre y su DNI, o como empresa, con su nombre y su CIF, y elige una contraseña. Después entra en la banca online con su DNI o su CIF y su contraseña.

Un cliente no se da de baja.

## Trabajador

El trabajador no se registra: lo da de alta otro trabajador. Entra en el panel con su email y su contraseña. El primero es admin, con contraseña admin, y ya existe al instalar la aplicación.

## Bloqueo y desbloqueo

Al cuarto intento fallido de entrada, el acceso del cliente se bloquea con la fecha del bloqueo. Solo un trabajador lo desbloquea.

## API key

La API key la crea un trabajador para una empresa. Si se vuelve a crear, la nueva sustituye a la anterior. Con ella, la empresa opera desde su aplicación.

## Páginas relacionadas

- [Cliente](cliente.md): los dos tipos de cliente y su acceso.
- [Trabajador](trabajador.md): el alta del trabajador y sus tareas en el panel.
