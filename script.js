// Función para imprimir mensajes en la página
function mostrar(mensaje) {
  const salida = document.getElementById("salida");
  const p = document.createElement("p");
  p.textContent = mensaje;
  salida.appendChild(p);
}

// Simula una tarea asíncrona con Promesa
function tarea(nombre, tiempo) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`✅ ${nombre} completada en ${tiempo / 1000}s`);
    }, tiempo);
  });
}

// Uso de async/await
async function ejecutarProceso() {
  document.getElementById("salida").innerHTML = ""; // limpiar salida
  mostrar("🚀 Inicio del proceso...");

  const paso1 = await tarea("Tarea 1", 2000);
  mostrar(paso1);

  const paso2 = await tarea("Tarea 2", 1500);
  mostrar(paso2);

  const paso3 = await tarea("Tarea 3", 1000);
  mostrar(paso3);

  mostrar("🏁 Proceso finalizado.");
}

// Escucha del botón
document.getElementById("btnIniciar").addEventListener("click", ejecutarProceso);