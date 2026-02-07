// Pega a nota do aluno
const nota = Number(prompt("Digite a nota do aluno (0 a 100):"));

// Verifica se o aluno foi aprovado ou reprovado
if (nota >= 60) {
  console.log("Aprovado!");
} else {
  console.log("Reprovado!");
}