const num1 = Number(prompt('Digite o primeiro número'));
const num2 = Number(prompt('Digite o segundo número'));
const op = prompt('Digite a operação desejada (+, -, *, /)');

let resultado;

if(Number.isNaN(num1) || Number.isNaN(num2)) {
    alert('Os números digitados não são válidos');
}

else if(op === '+') {
    resultado = num1 + num2;
    alert(`O resultado da soma entre ${num1} e ${num2} é ${resultado}`);
}
else if(op === '-') {
    resultado = num1 - num2;
    alert(`O resultado da subtração entre ${num1} e ${num2} é ${resultado}`);
}
else if(op === '*') {
    resultado = num1 * num2;
    alert(`O resultado da multiplicação entre ${num1} e ${num2} é ${resultado}`);
}
else if(op === '/') {
    resultado = num1 / num2;
    alert(`O resultado da divisão entre ${num1} e ${num2} é ${resultado}`);
}
else {
    alert('Erro: Operação inválida!');
}