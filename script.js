let alt = Number(prompt("Informe sua altura em metros:")); // Variável da altura do cliente

if(isNaN(alt)){ 
    alert("É aceito apenas a altura em NÚMEROS e em METROS!"); // Alerta caso ocorra um erro
}
else {
    if(alt >= 1.40){
        alert("Pode entrar no brinquedo."); // Alerta caso a altura seja a ncessária para entrar no brinquedo
    }
    else{
        alert("Altura insuficiente.");  // Alerta caso a altura não seja necessária para entrar no brinquedo
    }
}