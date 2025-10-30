// Cargar los datos desde JSON
async function cargarEstudiantes() {
  const response = await fetch("data/estudiantes.json");
  const estudiantes = await response.json();
  return estudiantes;
}

// Mostrar los estudiantes filtrados o mensaje si no hay resultados
function mostrarEstudiantes(lista) {
  const contenido = document.getElementById("contenido");
  const mensaje = document.getElementById("mensaje");
  const tabla = document.getElementById("tabla");

  contenido.innerHTML = "";

  if (lista.length === 0) {
    mensaje.style.display = "block";
    tabla.style.display = "none";
  } else {
    mensaje.style.display = "none";
    tabla.style.display = "table";
    lista.forEach(est => {
      contenido.innerHTML += `
        <tr>
          <td>${est.nombre}</td>
          <td>${est.curso}</td>
        </tr>`;
    });
  }
}

// Filtro dinámico según el texto ingresado
document.getElementById("buscador").addEventListener("input", async (e) => {
  const estudiantes = await cargarEstudiantes();
  const filtro = e.target.value.toLowerCase();
  const filtrados = estudiantes.filter(est => est.nombre.toLowerCase().includes(filtro));
  mostrarEstudiantes(filtrados);
});

// Cargar todos los estudiantes al inicio
(async () => {
  mostrarEstudiantes(await cargarEstudiantes());
})();

