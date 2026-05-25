## Preguntas Javascript ES Modules

### 1. ¿Para qué sirve export? ¿Qué pasa si no lo pones?
export sirve para hacer que variables, funciones o clases sean accesibles desde otros archivos. Es decir, permite compartir código entre módulos.

### 2. ¿Para qué sirve import? ¿Cómo se indica la ruta del archivo?
import sirve para traer código desde otro archivo o módulo.<br>
./archivo.js → mismo directorio<br>
../archivo.js → carpeta superior<br>
./carpeta/archivo.js → subcarpeta

### 3. ¿Por qué usamos type="module" en el HTML?
Se usa type="module" en HTML para que el navegador trate el archivo JavaScript como un módulo ES.

### 4. ¿Qué ventaja tiene separar el código en varios archivos en un proyecto real?
Legibilidad: cada archivo tiene una función concreta y es más fácil de entender.<br>
Reutilización: puedes usar el mismo código en distintos lugares con import/export.<br>
Mantenimiento: es más fácil corregir errores sin tocar todo el proyecto.<br>
Trabajo en equipo: varias personas pueden trabajar en distintos archivos sin pisarse.<br>
Escalabilidad: el proyecto crece sin convertirse en un único archivo enorme e inmanejable.