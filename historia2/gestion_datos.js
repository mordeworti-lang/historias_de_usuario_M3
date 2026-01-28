/**
 * GESTIÓN DE DATOS - Estructuras Avanzadas en JavaScript
 * Este programa demuestra el uso de objetos, sets y maps para
 * organizar y manipular información de manera eficiente.
 */

console.log("=== SISTEMA DE GESTIÓN DE DATOS ===\n");

// ============================================
// TASK 1: Creación del objeto de productos
// ============================================

/**
 * Objeto que contiene información de productos
 * Cada producto tiene: id, nombre y precio
 */
const productos = {
  producto1: {
    id: 1,
    nombre: "Laptop Dell",
    precio: 850.99,
    categoria: "Electrónica"
  },
  producto2: {
    id: 2,
    nombre: "Mouse Logitech",
    precio: 25.50,
    categoria: "Accesorios"
  },
  producto3: {
    id: 3,
    nombre: "Teclado Mecánico",
    precio: 120.00,
    categoria: "Accesorios"
  },
  producto4: {
    id: 4,
    nombre: "Monitor Samsung 24''",
    precio: 180.75,
    categoria: "Electrónica"
  },
  producto5: {
    id: 5,
    nombre: "Auriculares Sony",
    precio: 65.99,
    categoria: "Audio"
  }
};

console.log("📦 PRODUCTOS REGISTRADOS:");
console.log(productos);
console.log("\n");

// ============================================
// TASK 2: Uso de Set en JavaScript
// ============================================

console.log("🔢 TRABAJANDO CON SET:");
console.log("─".repeat(50));

// Crear un Set con valores repetidos para demostrar eliminación de duplicados
const numerosConDuplicados = [1, 2, 3, 4, 5, 2, 3, 6, 7, 8, 1, 9, 10, 5];
console.log("Array original con duplicados:", numerosConDuplicados);

// Crear el Set (elimina duplicados automáticamente)
const numerosUnicos = new Set(numerosConDuplicados);
console.log("Set sin duplicados:", numerosUnicos);
console.log("Tamaño del Set:", numerosUnicos.size);

// Agregar un nuevo número al Set
numerosUnicos.add(11);
console.log("\n✅ Número 11 agregado al Set");
console.log("Set actualizado:", numerosUnicos);

// Verificar si un número existe en el Set
const numeroBuscado = 5;
const existe = numerosUnicos.has(numeroBuscado);
console.log(`\n🔍 ¿El número ${numeroBuscado} existe en el Set? ${existe ? "Sí" : "No"}`);

// Eliminar un número del Set
const numeroAEliminar = 3;
numerosUnicos.delete(numeroAEliminar);
console.log(`\n❌ Número ${numeroAEliminar} eliminado del Set`);
console.log("Set actualizado:", numerosUnicos);

// Recorrer el Set usando for...of
console.log("\n📋 Recorriendo el Set con for...of:");
for (const numero of numerosUnicos) {
  console.log(`  → ${numero}`);
}

console.log("\n");

// ============================================
// TASK 3: Creación de un Map
// ============================================

console.log("🗺️  TRABAJANDO CON MAP:");
console.log("─".repeat(50));

/**
 * Map que relaciona la categoría del producto (clave) con el nombre del producto (valor)
 */
const mapaProductos = new Map();

// Llenar el Map con información de productos
mapaProductos.set("Electrónica", "Laptop Dell");
mapaProductos.set("Accesorios", "Mouse Logitech");
mapaProductos.set("Audio", "Auriculares Sony");

console.log("Map de productos creado:");
console.log(mapaProductos);
console.log("Tamaño del Map:", mapaProductos.size);

// Acceder a un valor específico del Map
console.log("\n🔎 Producto en categoría 'Electrónica':", mapaProductos.get("Electrónica"));

// Verificar si existe una clave
console.log("¿Existe la categoría 'Audio'?", mapaProductos.has("Audio"));

console.log("\n");

// ============================================
// TASK 4: Iteración sobre las estructuras de datos
// ============================================

console.log("🔄 ITERACIÓN SOBRE ESTRUCTURAS DE DATOS:");
console.log("─".repeat(50));

// Usar for...in para recorrer el objeto de productos
console.log("\n1️⃣  Recorriendo OBJETO con for...in:");
for (const clave in productos) {
  console.log(`\n  Clave: ${clave}`);
  console.log(`    → ID: ${productos[clave].id}`);
  console.log(`    → Nombre: ${productos[clave].nombre}`);
  console.log(`    → Precio: $${productos[clave].precio}`);
  console.log(`    → Categoría: ${productos[clave].categoria}`);
}

// Usar for...of para recorrer el Set
console.log("\n\n2️⃣  Recorriendo SET con for...of:");
for (const numero of numerosUnicos) {
  console.log(`  → Número: ${numero}`);
}

// Usar forEach() para recorrer el Map
console.log("\n\n3️⃣  Recorriendo MAP con forEach():");
mapaProductos.forEach((valor, clave) => {
  console.log(`  Categoría: ${clave} → Producto destacado: ${valor}`);
});

// Métodos adicionales de Object
console.log("\n\n4️⃣  Métodos de Object:");
console.log("\n  Object.keys() - Claves del objeto:");
console.log("  ", Object.keys(productos));

console.log("\n  Object.values() - Valores del objeto:");
Object.values(productos).forEach((producto, index) => {
  console.log(`    ${index + 1}. ${producto.nombre} - $${producto.precio}`);
});

console.log("\n  Object.entries() - Pares clave-valor:");
Object.entries(productos).forEach(([clave, valor]) => {
  console.log(`    ${clave}: ${valor.nombre}`);
});

console.log("\n");

// ============================================
// TASK 5: Validación y pruebas
// ============================================

console.log("✅ VALIDACIÓN Y PRUEBAS:");
console.log("─".repeat(50));

/**
 * Función para validar que un producto tenga todas las propiedades requeridas
 * @param {Object} producto - Objeto producto a validar
 * @returns {boolean} - true si el producto es válido, false en caso contrario
 */
function validarProducto(producto) {
  // Verificar que el producto exista
  if (!producto) {
    console.error("Error: El producto no existe");
    return false;
  }

  // Verificar que tenga id
  if (!producto.id || typeof producto.id !== "number") {
    console.error(`Error: El producto debe tener un ID numérico válido`);
    return false;
  }

  // Verificar que tenga nombre
  if (!producto.nombre || typeof producto.nombre !== "string" || producto.nombre.trim() === "") {
    console.error(`Error: El producto con ID ${producto.id} debe tener un nombre válido`);
    return false;
  }

  // Verificar que tenga precio
  if (producto.precio === undefined || typeof producto.precio !== "number" || producto.precio < 0) {
    console.error(`Error: El producto "${producto.nombre}" debe tener un precio numérico válido`);
    return false;
  }

  return true;
}

// Validar todos los productos
console.log("\n🔍 Validando productos:");
let productosValidos = 0;
let productosInvalidos = 0;

for (const clave in productos) {
  const esValido = validarProducto(productos[clave]);
  if (esValido) {
    console.log(`  ✅ ${productos[clave].nombre} - Válido`);
    productosValidos++;
  } else {
    console.log(`  ❌ Producto con clave "${clave}" - Inválido`);
    productosInvalidos++;
  }
}

console.log(`\n📊 Resultado: ${productosValidos} válidos, ${productosInvalidos} inválidos`);

// Mostrar resumen final
console.log("\n\n📋 RESUMEN FINAL:");
console.log("─".repeat(50));
console.log(`Total de productos (Objeto): ${Object.keys(productos).length}`);
console.log(`Números únicos (Set): ${numerosUnicos.size}`);
console.log(`Categorías registradas (Map): ${mapaProductos.size}`);

// Lista completa de productos
console.log("\n📦 Lista completa de productos:");
Object.values(productos).forEach((prod, index) => {
  console.log(`  ${index + 1}. ${prod.nombre} - $${prod.precio} (${prod.categoria})`);
});

// Lista de productos únicos usando Set
console.log("\n🔢 Números únicos en el Set:");
console.log("  ", Array.from(numerosUnicos).join(", "));

// Categorías y nombres de productos usando Map
console.log("\n🗂️  Categorías y productos destacados (Map):");
mapaProductos.forEach((producto, categoria) => {
  console.log(`  ${categoria}: ${producto}`);
});

console.log("\n=== FIN DEL SISTEMA DE GESTIÓN DE DATOS ===");
