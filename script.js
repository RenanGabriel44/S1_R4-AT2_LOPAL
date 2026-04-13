let num1 = Number(prompt("Informe o número desejado:")); // Variável que representa o número dado pelo cliente

let resul = num1 % 2 // Variável resultante da conta para descobrir se o número é ímpar ou par

if (isNaN(resul)) { // if com a mensagem de erro
    alert("Digite um número, por favor.")
}
else {
    if (resul == 0) { // if com a verificação de ímpar ou par
        alert("O seu número é par!") // mensagem de par
    }
    else {
        alert("O seu número é ímpar!") // mensagem de ímpar
    }
}