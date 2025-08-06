//Aguante JaviScript

// Variables y constantes
const productos = ["Camiseta", "Pantalón", "Zapatillas"];
const precios = [5000, 9000, 15000];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let total = parseInt(localStorage.getItem("total")) || 0;

const contenedorProductos = document.getElementById("productos");
const listaCarrito = document.getElementById("lista-carrito");
const totalElemento = document.getElementById("total");
const finalizarBtn = document.getElementById("finalizar");

// Mostrar productos en el DOM
function mostrarProductos() {
  productos.forEach((producto, index) => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `
      <strong>${producto}</strong> - $${precios[index]}
      <button onclick="agregarAlCarrito(${index})">Agregar</button>
    `;
    contenedorProductos.appendChild(div);
  });
}

// Agregar producto al carrito
function agregarAlCarrito(indice) {
  carrito.push(productos[indice]);
  total += precios[indice];
  actualizarCarrito();
}

// Actualizar el DOM y localStorage
function actualizarCarrito() {
  listaCarrito.innerHTML = "";
  carrito.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    listaCarrito.appendChild(li);
  });

  totalElemento.textContent = `Total: $${total}`;
  localStorage.setItem("carrito", JSON.stringify(carrito));
  localStorage.setItem("total", total);
}

// Finalizar compra
finalizarBtn.addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("No hay productos en el carrito");
  } else {
    alert(`Gracias por tu compra! Total: $${total}\nProductos: ${carrito.join(", ")}`);
    carrito = [];
    total = 0;
    localStorage.clear();
    actualizarCarrito();
  }
});

// Inicializar
mostrarProductos();
actualizarCarrito();


//Aguante JaviScript