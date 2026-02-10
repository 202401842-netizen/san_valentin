const inicio = new Date("2024-11-09T00:00:00");// CAMBIA ESTA FECHA

function actualizarContador() {
  const ahora = new Date();
  const diferencia = ahora - inicio;

  let segundos = Math.floor(diferencia / 1000);
  let minutos = Math.floor(segundos / 60);
  let horas = Math.floor(minutos / 60);
  let dias = Math.floor(horas / 24);

  horas = horas % 24;
  minutos = minutos % 60;
  segundos = segundos % 60;

  document.getElementById("contador").innerText =
    dias + " días " +
    horas + " horas " +
    minutos + " minutos " +
    segundos + " segundos";
}

setInterval(actualizarContador, 1000);
actualizarContador();
const arbol = document.getElementById("arbol");

const copa = document.getElementById("copa");

for (let i = 0; i < 120; i++) {
  const corazon = document.createElement("div");
  corazon.innerText = "❤️";
  corazon.className = "corazon";

  let x = Math.random() * 200;
  let y = Math.random() * 200;

  // Forma redondeada (copa)
  if ((x - 100) ** 2 + (y - 100) ** 2 < 9000) {
    corazon.style.left = x + "px";
    corazon.style.top = y + "px";
    copa.appendChild(corazon);
  }
}
const tronco = document.getElementById("tronco");

for (let i = 0; i < 40; i++) {
  const corazon = document.createElement("div");
  corazon.innerText = "🤎";
  corazon.className = "corazon";

  corazon.style.left = Math.random() * 20 + "px";
  corazon.style.top = Math.random() * 100 + "px";

  tronco.appendChild(corazon);
}

function respuesta() {
  document.getElementById("mensaje").innerText =
    "Sabía que dirías que sí 💖🥹";
}
const botonNo = document.getElementById("no");

botonNo.addEventListener("mouseover", function () {
  const x = Math.random() * 200;
  const y = Math.random() * 60;

  botonNo.style.left = x + "px";
  botonNo.style.top = y + "px";
});

function respuestaSi() {
  document.getElementById("mensaje").innerText =
    "Sabía que dirías que sí 🥹💖";
}

