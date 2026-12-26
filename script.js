const campoPeso = document.getElementById("peso");
const campoAltura = document.getElementById("altura");
const resultado = document.getElementById("resultado");
const botaoCalcular = document.getElementById("calcular");

botaoCalcular.addEventListener("click", function () {
    const peso = parseFloat(campoPeso.value);
    const altura = parseFloat(campoAltura.value);
    const imc = peso / (altura ** 2);
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc < 35) {
        classificacao = "Obesidade grau I";
    } else if (imc < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }

    resultado.textContent = `Seu IMC é: ${imc.toFixed(2)} - ${classificacao}`;
});