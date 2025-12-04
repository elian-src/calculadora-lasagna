let preparacion = Number(prompt("¿Cuántas capas tiene la lasaña?"));
let tiempoagregado = preparacion * 2;

if (preparacion < 1) {
    alert("La lasaña debe tener al menos una capa.");
}

const standard = 40;

let tiempo = Number(prompt("¿Cuántos minutos lleva la lasaña en el horno?"));

if (tiempo < 0) {
    alert("El tiempo no puede ser negativo.");
}

let tiempoRestante = standard - tiempo;
let tiempototal = tiempoagregado + standard;

let contenedor = document.createElement("div");
contenedor.className = "formulario";
contenedor.innerHTML = `
    <h2>Datos de la Lasaña</h2>
    <label>Capas de la lasaña:</label>
    <input type="text" value="${preparacion}" disabled>
    <label>Minutos restantes en el horno:</label>
    <input type="text" value="${tiempoRestante}" disabled>
    <label>Tiempo total de preparación (min):</label>
    <input type="text" value="${tiempototal}" disabled>
`;

document.body.appendChild(contenedor);
