/**
 * MINI-APP DE NOTAS
 * Manipulación del DOM y persistencia con Local Storage
 * Este programa permite agregar, eliminar y persistir notas en el navegador
 */

// ============================================
// TASK 2: Selección e inspección (JS)
// ============================================

console.log("=== MINI-APP DE NOTAS INICIADA ===\n");

// Seleccionar elementos del DOM usando getElementById
const inputNota = document.getElementById("inputNota");
const btnAgregar = document.getElementById("btnAgregar");
const listaNotas = document.getElementById("listaNotas");
const contadorNotas = document.getElementById("contadorNotas");
const emptyState = document.getElementById("emptyState");
const btnLimpiarTodo = document.getElementById("btnLimpiarTodo");

// Loggear en consola las referencias para confirmar que existen
console.log("📋 Elementos del DOM seleccionados:");
console.log("  - Input de nota:", inputNota);
console.log("  - Botón agregar:", btnAgregar);
console.log("  - Lista de notas:", listaNotas);
console.log("  - Contador de notas:", contadorNotas);
console.log("  - Empty state:", emptyState);
console.log("  - Botón limpiar todo:", btnLimpiarTodo);
console.log("\n");

// ============================================
// VARIABLES GLOBALES
// ============================================

// Arreglo para mantener las notas en memoria
let notasArray = [];

// Clave para Local Storage
const STORAGE_KEY = "notas";

// ============================================
// TASK 5: Persistencia con Local Storage
// ============================================

/**
 * Función para cargar notas desde Local Storage
 */
function cargarNotasDesdeStorage() {
  console.log("🔄 Cargando notas desde Local Storage...");
  
  try {
    // Intentar obtener las notas del Local Storage
    const notasGuardadas = localStorage.getItem(STORAGE_KEY);
    
    if (notasGuardadas) {
      // Parsear el JSON y asignarlo al arreglo
      notasArray = JSON.parse(notasGuardadas);
      console.log(`✅ ${notasArray.length} nota(s) cargada(s) desde Local Storage`);
      console.log("Notas cargadas:", notasArray);
      
      // Renderizar todas las notas cargadas
      notasArray.forEach((textoNota) => {
        renderizarNota(textoNota, false); // false = no guardar en storage nuevamente
      });
      
      actualizarContador();
      actualizarEmptyState();
    } else {
      console.log("ℹ️  No hay notas guardadas en Local Storage");
    }
  } catch (error) {
    console.error("❌ Error al cargar notas desde Local Storage:", error);
  }
}

/**
 * Función para guardar notas en Local Storage
 */
function guardarNotasEnStorage() {
  try {
    // Convertir el arreglo a JSON y guardarlo
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notasArray));
    console.log("💾 Notas guardadas en Local Storage:", notasArray);
  } catch (error) {
    console.error("❌ Error al guardar notas en Local Storage:", error);
  }
}

// ============================================
// TASK 3: Agregar notas al DOM
// ============================================

/**
 * Función para validar el input de la nota
 * @returns {boolean} - true si la validación es exitosa
 */
function validarInput() {
  const valorInput = inputNota.value.trim();
  
  if (valorInput === "") {
    // Mostrar mensaje de error si el input está vacío
    alert("⚠️ Por favor, escribe una nota antes de agregar");
    console.log("❌ Validación fallida: Input vacío");
    inputNota.focus();
    return false;
  }
  
  console.log("✅ Validación exitosa");
  return true;
}

/**
 * Función para renderizar una nota en el DOM
 * @param {string} textoNota - Texto de la nota a renderizar
 * @param {boolean} guardarEnStorage - Si debe guardar en Local Storage
 */
function renderizarNota(textoNota, guardarEnStorage = true) {
  // Crear el elemento <li>
  const li = document.createElement("li");
  li.className = "list-group-item nota-item d-flex justify-content-between align-items-center";
  
  // Crear el contenido de texto
  const spanTexto = document.createElement("span");
  spanTexto.textContent = textoNota;
  spanTexto.className = "flex-grow-1";
  
  // Crear el botón de eliminar
  const btnEliminar = document.createElement("button");
  btnEliminar.className = "btn btn-danger btn-sm btn-eliminar ms-2";
  btnEliminar.innerHTML = '<i class="bi bi-trash"></i> Eliminar';
  
  // Asignar evento al botón eliminar
  btnEliminar.addEventListener("click", () => {
    eliminarNota(li, textoNota);
  });
  
  // Agregar elementos al <li>
  li.appendChild(spanTexto);
  li.appendChild(btnEliminar);
  
  // Insertar el <li> en la lista usando appendChild
  listaNotas.appendChild(li);
  
  console.log(`📝 Nota agregada al DOM: "${textoNota}"`);
  
  // Guardar en el arreglo si es necesario
  if (guardarEnStorage) {
    notasArray.push(textoNota);
    guardarNotasEnStorage();
  }
}

/**
 * Función para agregar una nueva nota
 */
function agregarNota() {
  // Validar el input
  if (!validarInput()) {
    return;
  }
  
  // Obtener el valor del input
  const textoNota = inputNota.value.trim();
  
  // Renderizar la nota en el DOM
  renderizarNota(textoNota);
  
  // Limpiar el input
  inputNota.value = "";
  
  // Enfocar el input nuevamente
  inputNota.focus();
  
  // Actualizar contador y empty state
  actualizarContador();
  actualizarEmptyState();
  
  console.log("✅ Proceso de agregar nota completado\n");
}

// ============================================
// TASK 4: Eliminar notas del DOM
// ============================================

/**
 * Función para eliminar una nota del DOM y del arreglo
 * @param {HTMLElement} elementoLi - Elemento <li> a eliminar
 * @param {string} textoNota - Texto de la nota a eliminar
 */
function eliminarNota(elementoLi, textoNota) {
  // Remover el <li> del DOM usando removeChild
  listaNotas.removeChild(elementoLi);
  
  console.log(`🗑️  Nota eliminada del DOM: "${textoNota}"`);
  
  // Eliminar del arreglo
  const indice = notasArray.indexOf(textoNota);
  if (indice > -1) {
    notasArray.splice(indice, 1);
    guardarNotasEnStorage();
  }
  
  // Actualizar contador y empty state
  actualizarContador();
  actualizarEmptyState();
  
  console.log("✅ Proceso de eliminar nota completado\n");
}

/**
 * Función para limpiar todas las notas
 */
function limpiarTodasLasNotas() {
  // Confirmar acción
  const confirmar = confirm("¿Estás seguro de que deseas eliminar todas las notas?");
  
  if (confirmar) {
    // Vaciar el arreglo
    notasArray = [];
    
    // Limpiar el DOM (mantener solo el empty state)
    const notasActuales = listaNotas.querySelectorAll(".nota-item");
    notasActuales.forEach((nota) => {
      listaNotas.removeChild(nota);
    });
    
    // Guardar en Local Storage
    guardarNotasEnStorage();
    
    // Actualizar interfaz
    actualizarContador();
    actualizarEmptyState();
    
    console.log("🗑️  Todas las notas han sido eliminadas\n");
  }
}

// ============================================
// FUNCIONES AUXILIARES
// ============================================

/**
 * Función para actualizar el contador de notas
 */
function actualizarContador() {
  contadorNotas.textContent = notasArray.length;
}

/**
 * Función para mostrar/ocultar el empty state
 */
function actualizarEmptyState() {
  if (notasArray.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }
}

// ============================================
// EVENT LISTENERS
// ============================================

// Evento click del botón agregar
btnAgregar.addEventListener("click", agregarNota);

// Evento para agregar nota con la tecla Enter
inputNota.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    agregarNota();
  }
});

// Evento para limpiar todas las notas
btnLimpiarTodo.addEventListener("click", limpiarTodasLasNotas);

// ============================================
// INICIALIZACIÓN
// ============================================

/**
 * Función de inicialización que se ejecuta al cargar la página
 */
function inicializarApp() {
  console.log("🚀 Inicializando aplicación...\n");
  
  // Cargar notas desde Local Storage
  cargarNotasDesdeStorage();
  
  // Enfocar el input
  inputNota.focus();
  
  console.log("✅ Aplicación inicializada correctamente");
  console.log("─".repeat(50));
  console.log("💡 Abre la pestaña 'Application' > 'Local Storage' en DevTools");
  console.log("   para ver las notas guardadas en tiempo real");
  console.log("─".repeat(50));
  console.log("\n");
}

// Ejecutar inicialización cuando el DOM esté completamente cargado
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", inicializarApp);
} else {
  inicializarApp();
}

// ============================================
// TASK 6: Validación y evidencias
// ============================================

/**
 * Función para mostrar estadísticas en consola (útil para debugging)
 */
function mostrarEstadisticas() {
  console.log("\n📊 ESTADÍSTICAS DE LA APLICACIÓN:");
  console.log("─".repeat(50));
  console.log(`Total de notas: ${notasArray.length}`);
  console.log(`Notas en DOM: ${listaNotas.querySelectorAll(".nota-item").length}`);
  console.log(`Estado del Local Storage: ${localStorage.getItem(STORAGE_KEY) ? "Con datos" : "Vacío"}`);
  console.log("─".repeat(50));
  console.log("\n");
}

// Exponer función de estadísticas en la consola para debugging
window.mostrarEstadisticas = mostrarEstadisticas;

console.log("💡 TIP: Escribe 'mostrarEstadisticas()' en la consola para ver las estadísticas de la app");
