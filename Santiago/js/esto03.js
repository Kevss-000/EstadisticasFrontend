document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formAgregar');
  const tablaBody = document.querySelector('#tablaCalificaciones tbody');
  const spinner = document.getElementById('spinner');
  const btnCargar = document.getElementById('btnCargarDatos');
  const btnPDF = document.getElementById('btnExportarPDF');
  const barraPromedio = document.getElementById('barraPromedio');
  let promedioActual = 0;

  function animarPromedio(desde, hasta) {
    const valorMaximo = 5;
    const inicio = performance.now();
    const duracion = 800;
    const desdeLimitado = Math.min(desde, valorMaximo);
    const hastaLimitado = Math.min(hasta, valorMaximo);

    function animar(tiempo) {
      const progreso = Math.min((tiempo - inicio) / duracion, 1);
      const valor = desdeLimitado + (hastaLimitado - desdeLimitado) * progreso;
      const porcentaje = (valor / valorMaximo) * 100;

      barraPromedio.style.width = `${porcentaje.toFixed(1)}%`;
      barraPromedio.textContent = valor.toFixed(1);

      if (progreso < 1) requestAnimationFrame(animar);
    }
    requestAnimationFrame(animar);
  }

  function actualizarPromedio() {
    const filas = tablaBody.querySelectorAll('tr');
    if (filas.length === 0) {
      animarPromedio(promedioActual, 0);
      promedioActual = 0;
      return;
    }

    const promedios = Array.from(filas).map(f => parseFloat(f.children[2].textContent));
    const nuevoPromedio = promedios.reduce((a, b) => a + b, 0) / promedios.length;

    barraPromedio.classList.toggle('bg-success', nuevoPromedio >= 7);
    barraPromedio.classList.toggle('bg-warning', nuevoPromedio < 7 && nuevoPromedio >= 5);
    barraPromedio.classList.toggle('bg-danger', nuevoPromedio < 5);

    animarPromedio(promedioActual, nuevoPromedio);
    promedioActual = nuevoPromedio;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const materia = document.getElementById('materia').value.trim();
    const promedio = document.getElementById('promedio').value;
    const fecha = document.getElementById('fecha').value;
    if (!nombre || !materia || !promedio || !fecha) return;

    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td>${nombre}</td>
      <td>${materia}</td>
      <td>${promedio}</td>
      <td>${fecha}</td>
    `;
    tablaBody.appendChild(fila);
    form.reset();
    actualizarPromedio();
  });

  btnCargar.addEventListener('click', () => {
    spinner.classList.remove('d-none');
    btnCargar.disabled = true;

    setTimeout(() => {
      const datos = [
        { nombre: 'Ana Torres', materia: 'Matemáticas', promedio: 9.2, fecha: '2025-10-01' },
        { nombre: 'Luis Gómez', materia: 'Historia', promedio: 8.5, fecha: '2025-09-30' },
        { nombre: 'Carla Ruiz', materia: 'Ciencias', promedio: 9.8, fecha: '2025-10-02' },
      ];

      datos.forEach(d => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
          <td>${d.nombre}</td>
          <td>${d.materia}</td>
          <td>${d.promedio}</td>
          <td>${d.fecha}</td>
        `;
        tablaBody.appendChild(fila);
      });

      spinner.classList.add('d-none');
      btnCargar.disabled = false;
      actualizarPromedio();
    }, 2000);
  });

  // ✅ Exportar PDF (descarga directa)
  btnPDF.addEventListener('click', () => {
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();

      doc.setFontSize(14);
      doc.text('Resumen de Calificaciones', 14, 15);
      doc.autoTable({
        html: '#tablaCalificaciones',
        startY: 25,
        styles: { fontSize: 10 },
        headStyles: { fillColor: [0, 51, 153] }
      });

      const promedioVisual = Math.min(promedioActual, 5).toFixed(1);
      doc.text(`Promedio General (máx. visual 5.0): ${promedioVisual}`, 14, doc.lastAutoTable.finalY + 10);

      // 🔻 Descarga directa sin abrir ventana
      doc.save('resumen_calificaciones.pdf');
    } catch (error) {
      console.error("Error generando PDF:", error);
      alert("⚠️ No se pudo generar el PDF. Verifica que los archivos jsPDF estén en la carpeta /lib.");
    }
  });
});
