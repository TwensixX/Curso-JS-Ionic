## Separación de datos, lógica y DOM

Separamos datos, lógica y DOM en archivos distintos para mantener el código organizado y fácil de mantener.

- **Datos**: guardan el estado de la aplicación.
- **Lógica**: contiene las reglas y el comportamiento.
- **DOM**: gestiona la interfaz y la interacción con el usuario.

### ¿Por qué hacerlo?

- **Menos caos**: cada parte tiene su responsabilidad.
- **Más fácil de mantener**: los cambios afectan menos al resto del sistema.
- **Código reutilizable**: la lógica no depende de la interfaz.
- **Mejor escalabilidad**: el proyecto crece sin volverse inmanejable.

En resumen: separarlo evita mezclar todo en un solo archivo imposible de mantener.