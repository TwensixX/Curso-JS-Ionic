## Preguntas Docker

### 1. ¿Qué ha pasado al ejecutar hello-world? ¿Qué mensajes ha mostrado?
Al ejecutarlo, lo primero que va a hacer es buscar si ya existe la imagen 'hello-world' en el ordenador, en caso de no existir se instalará. Luego generará y correrá automáticamente un contenedor que mostrará el siguiente mensaje:

### 2. ¿Qué diferencia hay entre una imagen y un contenedor?
Una imagen es una plantilla inmutable que contiene el sistema, dependencias y configuración de una aplicación.

Un contenedor es la instancia en ejecución de esa imagen, es decir, el entorno ya activo y aislado donde la aplicación está funcionando.

### 3. ¿Docker ha instalado Apache en tu sistema o lo ha ejecutado de forma aislada?
Lo ha ejecutado de forma aislada.

Docker no instala Apache en tu sistema operativo directamente. En su lugar, lo ejecuta dentro de un contenedor, separado del sistema host, con sus propias dependencias y entorno.

### 4. ¿Qué significa -p 8080:80? ¿Por qué tiene dos números?
El primer número (8080) es el puerto del sistema host (tu máquina).
El segundo número (80) es el puerto del contenedor (donde corre el servicio, por ejemplo Apache).

### 5. ¿Qué pasaría si modificas el index.html mientras el contenedor está corriendo?
Cualquier cambio que hagas en index.html en tu máquina se refleja de inmediato dentro del contenedor. Sin embargo, habría que refrescar la página (localhost o el puerto donde esté asignado) para que se muestren los cambios.
<br>
<br>

## Preguntas Git y Github

### 1. ¿Qué es un repositorio? ¿Para qué sirve?
Un repositorio es un espacio donde se almacena y gestiona el código de un proyecto, junto con su historial de cambios.

### 2. ¿Qué es un commit? ¿Por qué son importantes los mensajes de commit?
Un commit es un punto de guardado del estado del proyecto en un momento concreto. Los mensaje importan porque muestran información de los cambios realizados al mismo proyecto.

### 3. ¿Qué diferencia hay entre Git y GitHub?
Git es la herramienta que gestiona el control de versiones en tu ordenador.<br>
GitHub es una plataforma online donde se guardan repositorios Git y se colabora con otras personas.

### 4. ¿Qué hace el comando git push? ¿Y git pull?
git push: envía tus cambios locales al repositorio remoto.<br>
git pull: descarga y actualiza tu repositorio local con los cambios del remoto.