let val1 = Number(prompt("Informe o valor de sua compra:"));

let per = val1 * 0.02;
let desc = val1 - per;

if(isNaN(val1)){
    alert("Tente informar o valor somente com números.")
}
else {
if(val1 >= 150){
alert(`O seu desconto foi de ${per} reais, e o valor final de sua compra foi de ${desc} reais.`);
}
else {
    alert(`O seu cashback foi de ${per} reais, e o valor final de sua compra foi de ${val1} reais.`);
}
}