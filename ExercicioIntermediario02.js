// Pega os números do usuário
const numero1 = Number(prompt("Digite o primeiro número:"));
const numero2 = Number(prompt("Digite o segundo número:"));
const numero3 = Number(prompt("Digite o terceiro número:"));

// Verifica qual número é o maior
let maiorNumero = numero1;
if (numero2 > maiorNumero) {
  maiorNumero = numero2;
}
if (numero3 > maiorNumero) {
  maiorNumero = numero3;
}

// Exibe o maior número
console.log("O maior número é:", maiorNumero);