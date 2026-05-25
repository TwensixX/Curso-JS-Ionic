## Preguntas Express

### 1. ¿Qué diferencia hay entre un servidor Express y Apache (el de la Práctica A)?
Apache es un servidor web listo para usar que sirve archivos directamente.

Express es un framework de Node.js para crear tu propio servidor con lógica en JavaScript (rutas, APIs, etc.).

### 2. ¿Por qué añadimos "type": "module" al package.json?
Para que Node.js trate los archivos .js como módulos ES.

Así puedes usar import y export en lugar de require() y module.exports.

### 3. ¿Qué ocurre cuando visitas http://localhost:3000 en el navegador?
El navegador hace una petición HTTP a tu servidor en el puerto 3000.

Si el servidor (por ejemplo Express) está activo, recibe la petición y responde con una página, archivo o mensaje que hayas configurado. Si no está activo, da error de conexión.

### 4. ¿Qué ventaja tiene tener el servidor en un contenedor Docker?
Permite ejecutar el servidor aislado del sistema.

Ventajas:

· Mismo entorno en cualquier máquina (no “en mi PC funciona”).
· Fácil de instalar y ejecutar.
· Aislamiento de dependencias y versiones.
· Más sencillo de desplegar en producción.