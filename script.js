let alt = Number(prompt("Informe sua altura em metros:"));

if(isNaN(alt)){
    alert("É aceito apenas a altura em NÚMEROS e em METROS!");
}
else {
    if(alt >= 1.40){
        alert("Pode entrar no brinquedo.");
    }
    else{
        alert("Altura insuficiente.");
    }
}