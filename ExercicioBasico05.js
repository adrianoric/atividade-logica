// Pega a idade do usuário
const idade = Number(prompt("Digite sua idade:"));

// Verifica a classificação da idade
if (idade <= 12) {
  console.log("Criança");
} else if (idade <= 17) {
  console.log("Adolescente");
} else {
  console.log("Adulto");
}