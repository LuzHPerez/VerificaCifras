function verificarCifras() {
  const input = document.getElementById("numero").value;
  const resultado = document.getElementById("resultado");

  // Convertimos el valor a número
  const numero = parseInt(input);

  // Validamos que sea un número entero positivo
  if (isNaN(numero) || numero <= 0) {
    resultado.textContent = "Por favor, ingresa un número entero positivo válido.";
    return;
  }

  const longitud = numero.toString().length;

  if (longitud === 1) {
    resultado.textContent = "El número tiene 1 cifra.";
  } else if (longitud === 2) {
    resultado.textContent = "El número tiene 2 cifras.";
  } else if (longitud === 3) {
    resultado.textContent = "El número tiene 3 cifras.";
  } else {
    resultado.textContent = "Error: el número tiene más de 3 cifras.";
  }
}