// Primera seccion: Imports.
import { series, task, src, dest } from "gulp";
import babel from "gulp-babel";

// Segunda seccion: Tareas.
function task_1(done) {
  console.log("*** Hola desde Gulp ***");
  done();
}

function task_2(done) {
  console.log("*** Segundo hola desde Gulp ***");
  done();
}

function babelTask() {
  const babelOptions = {
    presets: ["@babel/preset-env"],
  };

  return src("src/**/*.js") // Ruta a tus archivos JavaScript de origen
    .pipe(babel(babelOptions)) // Transpila con Babel
    .pipe(dest("dest")); // Ruta de destino para los archivos transpilados
}

// Tercera seccion: Exportacion.
export { task_1, task_2 };
export default series(task_1, task_2);
