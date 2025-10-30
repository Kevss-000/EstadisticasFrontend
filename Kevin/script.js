// Cargar datos desde JSON y renderizar gráfico
fetch("data.json")
  .then(res => res.json())
  .then(data => {
    const datosApoyo = data.apoyos;

    // Procesar datos
    const etiquetas = datosApoyo.map(item => item.tipo);
    const valores = datosApoyo.map(item => item.cantidad);
    const colores = ["#4285F4", "#F4B400"];

    // Crear gráfico
    const ctx = document.getElementById("graficoApoyo").getContext("2d");
    const grafico = new Chart(ctx, {
      type: "pie",
      data: {
        labels: etiquetas,
        datasets: [{
          data: valores,
          backgroundColor: colores,
          borderColor: "#fff",
          borderWidth: 2
        }]
      },
      options: {
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: "Tipos de Apoyo Estudiantil",
            font: { size: 16 }
          }
        }
      }
    });

    // Botón para descargar el gráfico
    const botonDescargar = document.getElementById("descargarBtn");
    botonDescargar.addEventListener("click", () => {
      const enlace = document.createElement("a");
      enlace.download = "reporte_apoyo_estudiantil.png";
      enlace.href = grafico.toBase64Image(); // método nativo de Chart.js
      enlace.click();
    });
  })
  .catch(error => console.error("Error cargando los datos:", error));
