console.log("=== SISTEMA DE GESTIÓN DE DATOS ===\n");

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
console.log("PRODUCTOS REGISTRADOS:");


const listaNumeros = [ 1,2,3,3,4,4,5,5,2,4,6,7,8,9,10 ];
console.log("LISTA DE NUMEROS:");
console.log("Array original con duplicados:", listaNumeros);
console.log("\n")

const numerosUnicos = new Set(listaNumeros);
console.log("NUMEROS UNICOS:");
console.log("Set sin duplicados:", numerosUnicos);
console.log("Tamaño del Set:", numerosUnicos.size);
console.log("\n");

numerosUnicos.add(11);
console.log("NUMEROS UNICOS DESPUES DE AGREGAR 11:");
console.log("Set actualizado:", numerosUnicos);
console.log("\n");

const numeroBuscado = 11;
const existe = numerosUnicos.has(numeroBuscado);
console.log(`\n ¿El número ${numeroBuscado} existe en el Set? ${existe ? "Sí" : "No"}`);

const numeroAEliminar = 11;
numerosUnicos.delete(numeroAEliminar);
console.log(`\n Número ${numeroAEliminar} eliminado del Set`);
console.log("Set actualizado:", numerosUnicos);
console.log("\n");


console.log("\n Recorriendo el Set con for...of:");
for (const numero of numerosUnicos) {
  console.log(`  → ${numero}`);
}
console.log("\n");

console.log("TRABAJO CON MAP:");
console.log("─".repeat(50));

const mapaProductos = new Map();

mapaProductos.set("Electrónica", "Laptop Dell");
mapaProductos.set("Accesorios", "Mouse Logitech");
mapaProductos.set("Audio", "Auriculares Sony");

console.log("Mapa de productos creado:");
console.log(mapaProductos);
console.log("Tamaño del Map:", mapaProductos.size);

console.log("\n Producto en categoría 'Electrónica':", mapaProductos.get("Electrónica"));

console.log("¿Existe la categoría 'Audio'?", mapaProductos.has("Audio"));

console.log("\n");

console.log(" ITERACIÓN SOBRE ESTRUCTURAS DE DATOS:");
console.log("─".repeat(50));

console.log("\n Recorriendo OBJETO con for...in:");

for(const clave in productos) {
  console.log(`  → $ID: ${productos[clave].id}  
  - NOMBRE: ${productos[clave].nombre} 
  - PRECIO: $${productos[clave].precio} 
  - CATEGORIA: ${productos[clave].categoria}\n`);
}

console.log("\n\n Recorriendo SET con for...of:")
for(const numero of numerosUnicos) {
  console.log(`  → Número: ${numero}`);
}

console.log("\n\n Recorriendo MAP con forEach():");
mapaProductos.forEach((valor, clave) => {
  console.log(`  Categoría: ${clave} → Producto destacado: ${valor}`);
});

console.log("\n\n Métodos de Object:");
console.log("\n  Object.keys() - Claves del objeto:");
console.log("  ", Object.keys(productos));

console.log("\n  Object.values() - Valores del objeto:");
Object.values(productos).forEach((producto, index) => {
  console.log(`  → Producto ${index + 1}: ${producto.nombre} - $${producto.precio}`);
});

console.log("\n  Object.entries() - Pares clave-valor:");
Object.entries(productos).forEach(([clave, valor]) => {
  console.log(`  → ${clave}: ${valor.nombre}`);
});


console.log("\n");

console.log(" VALIDACIÓN Y PRUEBAS:");
console.log("─".repeat(50));

function validarProducto(producto) {
  if(!producto) {
    console.error("Error: El producto no existe");
    return false;
  }
  if (!producto.id || typeof producto.id !== "number") {
    console.error("Error: El producto debe tener un ID numérico válido");
    return false;
  }

  if (!producto.nombre || typeof producto.nombre !== "string" || producto.nombre.trim() === "") {
    console.error("Error: El producto debe tener un nombre válido");
    return false;
  }

  if (!producto.precio || typeof producto.precio !== "number" || producto.precio < 0) {
    console.error("Error: El producto debe tener un precio válido");
    return false;
  }

  if (!producto.categoria || typeof producto.categoria !== "string" || producto.categoria.trim() === "") {
    console.error("Error: El producto debe tener una categoría válida");
    return false;
  }

  return true;
}

console.log("\n Validando productos:");
let productosValidos = 0;
let productosInvalidos = 0;
for (const clave in productos){
  const esValido = validarProducto(productos[clave]);
  esValido
    ? (console.log(`   ${productos[clave].nombre} - Válido`), productosValidos++)
    : (console.log(`  Producto con clave "${clave}" - Inválido`), productosInvalidos++);
}


console.log(`\n Resultado: ${productosValidos} válidos, ${productosInvalidos} inválidos`);

console.log("\n\n RESUMEN FINAL:");
console.log("─".repeat(50));

console.log(`Total de productos: ${Object.keys(productos).length}`)
console.log(`Números únicos: ${numerosUnicos.size}`)
console.log(`Categorías: ${mapaProductos.size}`)