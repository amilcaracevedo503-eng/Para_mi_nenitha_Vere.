// Contador de tiempo
const fechaInicio = new Date("2025-12-12T20:00:00");
const tiempo = document.getElementById("tiempo");

tiempo.style.fontFamily = "'Indie Flower', cursive";
tiempo.style.fontSize = "19px";

function actualizarTiempo() {
  const ahora = new Date();
  const diferencia = ahora - fechaInicio;

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
  const segundos = Math.floor((diferencia / 1000) % 60);

  tiempo.textContent = `${dias} días, ${horas} horas, ${minutos} minutos, ${segundos} segundos`;
}

setInterval(actualizarTiempo, 1000);
actualizarTiempo();

// Animación de abrir carta al hacer clic en toda la portada
const card = document.querySelector('.card');
const portada = document.querySelector('.portada');

portada.addEventListener('click', () => {
  card.classList.add('abierta');
});