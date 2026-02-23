function toCents(value) {
  return Math.round(parseFloat(value) * 100);
}

function fromCents(value) {
  return (value / 100).toFixed(2);
}

function calcular(operacao) {
  const v1 = document.getElementById("valor1").value;
  const v2 = document.getElementById("valor2").value;

  if (!v1 || !v2) {
    alert("Preencha os dois valores.");
    return;
  }

  const c1 = toCents(v1);
  const c2 = toCents(v2);

  let resultado;

  switch (operacao) {
    case "+":
      resultado = c1 + c2;
      break;
    case "-":
      resultado = c1 - c2;
      break;
    case "*":
      resultado = (c1 * c2) / 100;
      break;
    case "/":
      if (c2 === 0) {
        alert("Não é possível dividir por zero.");
        return;
      }
      resultado = (c1 * 100) / c2;
      break;
  }

  document.getElementById("resultado").innerText =
    "Resultado: R$ " + fromCents(resultado);
}
