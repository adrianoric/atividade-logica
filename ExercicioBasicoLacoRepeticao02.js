// Pega o número do usuário
const numero = Number(prompt("Digite um número:"));

// Exibe a tabuada do número de 1 a 10
for (let i = 1; i <= 10; i++) {
  const resultado = numero * i;
  console.log(`${numero} x ${i} = ${resultado}`);
}