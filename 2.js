const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const productos = [];
const IVA_RATE = 0.13;

function agregarProducto(nombre, precio, cantidad) {
  productos.push({
    nombre,
    precio: parseFloat(precio),
    cantidad: parseInt(cantidad),
    subtotal: parseFloat(precio) * parseInt(cantidad)
  });
}

function calcularSubtotal() {
  return productos.reduce((acc, p) => acc + p.subtotal, 0);
}

function calcularIva(subtotal) {
  return subtotal * IVA_RATE;
}

function calcularDescuento(subtotal) {
  if (subtotal >= 100) return subtotal * 0.10;
  if (subtotal >= 50) return subtotal * 0.05;
  return 0;
}

function mostrarResumen(subtotal, iva, descuento, total) {
  console.log("\n===== RESUMEN DE COMPRA =====\n");
  if (productos.length === 0) {
    console.log("No se agregaron productos.");
    return;
  }

  console.log("Productos:");
  productos.forEach((p, idx) => {
    console.log(
      `${idx + 1}. ${p.nombre} - Precio: $${p.precio.toFixed(2)} - Cantidad: ${p.cantidad} - Subtotal: $${p.subtotal.toFixed(2)}`
    );
  });

  console.log("\nCalculos:");
  console.log(`Subtotal: $${subtotal.toFixed(2)}`);
  console.log(`IVA (${(IVA_RATE * 100).toFixed(0)}%): $${iva.toFixed(2)}`);
  console.log(`Descuento aplicado: $${descuento.toFixed(2)}`);
  console.log(`Total a pagar: $${total.toFixed(2)}`);
  console.log("\nGracias por su compra!\n");
}


function preguntar(prompt) {
  return new Promise((resolve) => rl.question(prompt, (res) => resolve(res)));
}

async function agregarProductosInteractivo() {
  console.log("\n--- Agregar productos (deje el nombre vacio para terminar) ---");
  while (true) {
    let nombre = (await preguntar("Nombre del producto: ")).trim();
    if (nombre === "") break;

    let precioStr = (await preguntar("Precio unitario: $")).trim();
    let precio = parseFloat(precioStr);
    while (isNaN(precio) || precio < 0) {
      precio = parseFloat((await preguntar("Precio invalido. Ingrese precio unitario: $")).trim());
    }

    let cantidadStr = (await preguntar("Cantidad: ")).trim();
    let cantidad = parseInt(cantidadStr);
    while (isNaN(cantidad) || cantidad < 0) {
      cantidad = parseInt((await preguntar("Cantidad invalida. Ingrese cantidad: ")).trim());
    }

    agregarProducto(nombre, precio, cantidad);
    console.log(`Producto "${nombre}" agregado.\n`);
  }
}

async function flujoCompra() {
  console.log("=== Sistema de Facturacion para Tienda ===");


  await agregarProductosInteractivo();

  if (productos.length === 0) {
    console.log("\nNo se ingresaron productos. Terminando sesion.");
    rl.close();
    return;
  }

 
  const subtotal = calcularSubtotal();
  const iva = calcularIva(subtotal);
  const descuento = calcularDescuento(subtotal);
  const total = subtotal + iva - descuento;


  mostrarResumen(subtotal, iva, descuento, total);

  rl.close();
}

flujoCompra();