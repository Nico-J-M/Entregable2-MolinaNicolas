//Aguante JaviScript

// Variables y constantes
const productos = ["Camiseta", "Pantalón", "Zapatillas"];
const precios = [5000, 9000, 15000];
let carrito = [];
let total = 0;

// Función para mostrar productos
function mostrarProductos() {
  console.log("Productos disponibles:");
  for (let i = 0; i < productos.length; i++) {
    console.log(`${i + 1}: ${productos[i]} - $${precios[i]}`);
  }
}

// Función para agregar producto al carrito
function agregarAlCarrito() {
  let seguirComprando = true;

  while (seguirComprando) {
    mostrarProductos();
    let opcion = parseInt(prompt("Elige un producto (1-3):"));
    
    if (opcion >= 1 && opcion <= productos.length) {
      carrito.push(productos[opcion - 1]);
      total += precios[opcion - 1];
      alert(`${productos[opcion - 1]} agregado al carrito`);
    } else {
      alert("Opción inválida");
    }

    seguirComprando = confirm("¿Querés agregar otro producto?");
  }
}

// Función final
function finalizarCompra() {
  if (carrito.length === 0) {
    alert("No compraste nada 😢");
  } else {
    alert(`Gracias por tu compra! Total: $${total}\nProductos: ${carrito.join(", ")}`);
    console.log("Compra finalizada:", carrito, "Total: $" + total);
  }
}

// Flujo principal
agregarAlCarrito();
finalizarCompra();

//Aguante JaviScript