let num1 = Number(prompt("Informe o número desejado:"));

let resul = num1 % 2

if (isNaN(resul)) {
    alert("Digite um número, por favor.")
}
else {
    if (resul == 0) {
        alert("O seu número é par!")
    }
    else {
        alert("O seu número é ímpar!")
    }
}