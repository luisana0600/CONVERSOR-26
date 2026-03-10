async function convertir(){

let cantidad = document.getElementById("cantidad").value;
let origen = document.getElementById("monedaOrigen").value;
let destino = document.getElementById("monedaDestino").value;

let url = `https://open.er-api.com/v6/latest/${origen}`;

let respuesta = await fetch(url);
let datos = await respuesta.json();

let tasa = datos.rates[destino];

let resultado = cantidad * tasa;

document.getElementById("resultado").innerText =
"Resultado: " + resultado.toFixed(2) + " " + destino;

}