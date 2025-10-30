// HU-FRONT-EST01.js
// Mostrar dos gráficos de asistencia por mes con Chart.js y DataLabels

document.addEventListener("DOMContentLoaded", () => {
  // Registrar plugin de etiquetas
  Chart.register(ChartDataLabels);

  // ====== DATOS SIMULADOS ======
  const primerSemestre = [
    { mes: "Enero", porcentaje: 95 },
    { mes: "Febrero", porcentaje: 88 },
    { mes: "Marzo", porcentaje: 92 },
    { mes: "Abril", porcentaje: 85 },
    { mes: "Mayo", porcentaje: 90 },
    { mes: "Junio", porcentaje: 93 },
  ];

  const segundoSemestre = [
    { mes: "Julio", porcentaje: 89 },
    { mes: "Agosto", porcentaje: 91 },
    { mes: "Septiembre", porcentaje: 94 },
    { mes: "Octubre", porcentaje: 87 },
    { mes: "Noviembre", porcentaje: 90 },
    { mes: "Diciembre", porcentaje: 96 },
  ];

  // Función para obtener colores según el porcentaje
  const getColor = (valor) => {
    if (valor >= 90) return "#16a34a"; // verde
    if (valor >= 80) return "#f59e0b"; // amarillo
    return "#ef4444"; // rojo
  };

  // Función para crear gráfico
  const crearGrafico = (idCanvas, datos, titulo) => {
    const ctx = document.getElementById(idCanvas).getContext("2d");
    const labels = datos.map(d => d.mes);
    const valores = datos.map(d => d.porcentaje);
    const colores = valores.map(v => getColor(v));

    new Chart(ctx, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [{
          data: valores,
          backgroundColor: colores,
          borderColor: colores,
          borderWidth: 1,
          barPercentage: 0.6,
          categoryPercentage: 0.8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          datalabels: {
            color: "#0f172a",
            anchor: "end",
            align: "start",
            offset: -6,
            font: { size: 12, weight: "600" },
            formatter: (v) => `${v}%`
          },
          title: {
            display: true,
            text: titulo,
            padding: { top: 6, bottom: 6 },
            font: { size: 14, weight: "600" }
          },
          tooltip: {
            callbacks: {
              label: (ctx) => `Asistencia: ${ctx.parsed.y}%`
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            ticks: { callback: (v) => `${v}%` },
            grid: { color: "#e2e8f0" }
          },
          x: {
            grid: { display: false },
            ticks: { color: "#334155" }
          }
        }
      }
    });
  };

  // Crear los dos gráficos
  crearGrafico("graficoAsistencia1", primerSemestre, "Porcentaje de asistencia (Enero - Junio)");
  crearGrafico("graficoAsistencia2", segundoSemestre, "Porcentaje de asistencia (Julio - Diciembre)");
});
