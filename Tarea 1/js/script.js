const boton = document.getElementById("btnColor");
const caja = document.getElementById("cajaColor");

boton.addEventListener("click", () => {
  caja.style.backgroundColor = "red";
});
let azul = true;

boton.addEventListener("click", () => {
  if (azul) {
    caja.style.backgroundColor = "red";
  } else {
    caja.style.backgroundColor = "#0d6efd";
  }
  azul = !azul;
});

