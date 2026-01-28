/**
 * SISTEMA INTERACTIVO - Validación de Usuario
 * Este programa solicita nombre y edad al usuario, valida los datos
 * y muestra mensajes dinámicos según las condiciones establecidas.
 */

// ============================================
// TASK 1: Configuración inicial del proyecto
// ============================================

/**
 * Función principal que ejecuta el sistema interactivo
 */
function iniciarSistema() {
  console.log("=== SISTEMA INTERACTIVO INICIADO ===\n");

  // ============================================
  // TASK 2: Entrada de datos del usuario
  // ============================================

  // Solicitar el nombre del usuario usando prompt()
  const nombreUsuario = prompt("Por favor, ingresa tu nombre:");

  // Validar que el nombre no esté vacío
  if (!nombreUsuario || nombreUsuario.trim() === "") {
    console.error("Error: Debes ingresar un nombre válido.");
    alert("Error: Debes ingresar un nombre válido."); 
    return; // Terminar la ejecución si no hay nombre
  }

  // Solicitar la edad del usuario
  const edadIngresada = prompt("Por favor, ingresa tu edad:");

  // ============================================
  // TASK 3: Validación de la edad
  // ============================================

  // Convertir la edad a número y validar
  const edadUsuario = Number(edadIngresada);

  // Verificar si la edad es un número válido
  if (isNaN(edadUsuario) || edadIngresada.trim() === "" || edadUsuario < 0) {
    console.error("Error: Por favor, ingresa una edad válida en números.");
    alert("Error: Por favor, ingresa una edad válida en números.");
    return; // Terminar la ejecución si la edad no es válida
  }

  // Mostrar en consola los datos ingresados
  console.log(`Nombre ingresado: ${nombreUsuario}`);
  console.log(`Edad ingresada: ${edadUsuario}`);

  // ============================================
  // TASK 4: Condicionales y mensajes dinámicos
  // ============================================

  let mensajeResultado = "";

  // Evaluar la edad y generar el mensaje correspondiente
  if (edadUsuario < 18) {
    // Usuario menor de edad
    mensajeResultado = `Hola ${nombreUsuario}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`;
  } else {
    // Usuario mayor de edad
    mensajeResultado = `Hola ${nombreUsuario}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`;
  }

  // Mostrar el mensaje en consola y con alert
  console.log(`\n${mensajeResultado}`);
  alert(mensajeResultado);

  console.log("\n=== SISTEMA INTERACTIVO FINALIZADO ===");
}

// ============================================
// EJECUCIÓN DEL PROGRAMA
// ============================================

// Iniciar el sistema cuando se cargue el script
iniciarSistema();
