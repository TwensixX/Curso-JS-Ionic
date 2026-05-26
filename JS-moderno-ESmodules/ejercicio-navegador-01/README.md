## Preguntas Ejercicio 1

### 1. ¿Para qué sirve export en calculadora.js?
Sirve para permitir que la función calcularPrecioConIva salga del archivo y pueda ser usada en el módulo main.

### 2. ¿Qué pasaría si quitamos type="module" del script en el HTML?
Si quitas type="module" del  HTML, el navegador dejaría de tratar el archivo JavaScript como un módulo.

### 3. ¿Por qué calculadora.js no usa document.querySelector?
Porque calculadora.js solo contiene la lógica de cálculo y no la interfaz.

No usa document.querySelector porque no depende del DOM. Eso lo hace main.js, que se encarga de la página y los eventos.

### 4. ¿Cómo harías que el precio base se lea de un input del usuario?
Usando un input en el HTML y leyendo su valor desde main.js con document.querySelector.