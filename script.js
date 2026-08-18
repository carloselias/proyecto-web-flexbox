const formulario = document.getElementById("formCompra");
const resultado = document.getElementById("mensajeCompra");

const precios = {
  servicio_moda: 150,
  acompanamiento_diario: 120
};

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const producto = document.getElementById("producto").value;
  const cantidad = Number(document.getElementById("cantidad").value);

  if (!nombre || !correo || !producto || !cantidad) {
    resultado.textContent = "Completa todos los campos para continuar.";
    resultado.classList.add("visible");
    return;
  }

  const precioUnitario = precios[producto] || 0;
  const total = precioUnitario * cantidad;

  resultado.textContent =
    `Nombre: ${nombre} | Correo: ${correo} | Total: Q${total.toFixed(2)}`;

  resultado.classList.add("visible");
});