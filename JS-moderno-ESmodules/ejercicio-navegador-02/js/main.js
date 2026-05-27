"use strict";

import {crearTextoAlumno, alumno} from "./alumno.js";

const descAlumno = crearTextoAlumno(alumno);

document.getElementById("descripcion").textContent = descAlumno;