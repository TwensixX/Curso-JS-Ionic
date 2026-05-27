"use strict";

import { crearTextoAlumno, alumnos } from "./alumno.js";

for (let alumno of alumnos) {
  const contenedor = document.getElementById("descripcion");
  const nuevoParrafo = document.createElement("p");
  nuevoParrafo.textContent = crearTextoAlumno(alumno);
  contenedor.appendChild(nuevoParrafo);
}

