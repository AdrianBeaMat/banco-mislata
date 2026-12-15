---
description: Las palabras propias del front y qué significan
---

# Glosario

- **Api**: el servicio de `api/` que habla con un controller del back. «La api de cuentas» es
  `CuentaBancariaApi`, no la API entera.
- **Componente de atributo**: componente que no genera una etiqueta propia: se aplica a una etiqueta
  nativa (`button[boton]`, `a[boton]`) y le añade clases y comportamiento. El botón es el caso del
  proyecto.
- **Componente de interfaz**: componente de `shared/ui/` que no conoce el negocio y podría llevarse
  a otra app. Lleva selector `mlt-*`, salvo el botón.
- **Componente de negocio**: componente de `features/<funcionalidad>/componentes/` que conoce el
  dominio y se reutiliza entre funcionalidades. Lleva selector `mlt-*`.
- **Diálogo**: ventana modal de Material con dos piezas: el componente de contenido y su
  `-service.ts`. Se abre con `open(ConfiguracionDialogo, …)`, nunca con `MatDialog` desde una
  página. No lleva selector.
- **Funcionalidad**: cada opción del menú. Una carpeta de `features/`, en singular (`cuenta`), con
  su fichero de rutas.
- **Página**: componente que crea el router. No lleva selector, no lleva `.scss` y compone
  componentes de `shared/`.
- **Recurso**: `httpResource` que devuelve un servicio de `api/` y que consume `mlt-recurso` en la
  plantilla. Trae los datos, el estado de carga y el error.
- **Subfuncionalidad**: parte de una funcionalidad con su propia opción de menú, como
  Administración › Clientes. Lleva su carpeta con `paginas/`, `dialogos/` y `componentes/`.
- **Vista**: modelo de `api/views/` que devuelven varios controllers. Existe para que una carpeta de
  controller no dependa de otra.
