// Notas simuladas
const notas = [2.5, 3.8, 4.2, 1.9, 3.0, 4.0, 2.8, 3.5, 2.9, 4.8, 3.3, 1.5, 2.2, 4.5, 3.7, 2.0, 3.9, 4.1, 2.6, 3.4, 1.8, 4.3, 2.7, 3.6, 4.4];

let aprobados = notas.filter(n => n >= 3.0).length;
let reprobados = notas.filter(n => n < 3.0).length;
let total = notas.length;

let porcentajeAprobados = (aprobados / total) * 100;
let porcentajeReprobados = (reprobados / total) * 100;

// Elementos
const grafico = document.getElementById("grafico");
const textoAprobados = document.getElementById("textoAprobados");
const textoReprobados = document.getElementById("textoReprobados");
const tipoGrafico = document.getElementById("tipoGrafico");

// Mostrar texto con valores finales
textoAprobados.textContent = 
  `Aprobados: ${aprobados} (${porcentajeAprobados.toFixed(1)}%)`;
textoReprobados.textContent = 
  `Reprobados: ${reprobados} (${porcentajeReprobados.toFixed(1)}%)`;

// Animación inicial
let progreso = 0;
const animacion = setInterval(() => {
  if (progreso >= porcentajeAprobados) {
    clearInterval(animacion);
  } else {
    progreso += 1;
    actualizarGrafico();
  }
}, 30);

// Función para actualizar según tipo
function actualizarGrafico() {
  const tipo = tipoGrafico.value;

  if (tipo === "pie") {
    grafico.className = "pie";
    grafico.style.background = `
      conic-gradient(
        #4caf50 0% ${progreso}%,
        #f44336 ${progreso}% 100%
      )
    `;
  } else if (tipo === "bar") {
    grafico.className = "bar";
    grafico.style.background = `
      linear-gradient(
        to right,
        #4caf50 0% ${progreso}%,
        #f44336 ${progreso}% 100%
      )
    `;
  } else if (tipo === "line") {
    grafico.className = "line";
    grafico.style.background = `
      linear-gradient(
        to top,
        #4caf50 ${progreso}%,
        #f44336 ${progreso + 10}% 100%
      )
    `;
  }
}

// Cambia el gráfico al seleccionar tipo
tipoGrafico.addEventListener("change", () => {
  progreso = 0; // reinicia animación al cambiar tipo
  const anim = setInterval(() => {
    if (progreso >= porcentajeAprobados) clearInterval(anim);
    else {
      progreso += 1;
      actualizarGrafico();
    }
  }, 20);
});
