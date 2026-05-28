import { lista } from "./productos.js";
import { crearTextoResumen, obtenerNombres } from "./utilidadesProductos.js";

const contenedor = document.getElementById("productos");
const nuevoParrafo = document.createElement("p");
nuevoParrafo.textContent = crearTextoResumen(lista);
contenedor.appendChild(nuevoParrafo);

const unorderedList = document.getElementById("nomProductos");
const nombres = obtenerNombres(lista);

nombres.forEach((nombre) => {
  const nuevoLi = document.createElement("li");
  nuevoLi.textContent = nombre;
  unorderedList.appendChild(nuevoLi);
});
