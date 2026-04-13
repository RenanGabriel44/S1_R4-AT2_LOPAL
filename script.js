let sen1 = prompt("Informe sua senha:"); // Senha enviada pelo cliente
let sen2 = prompt("Confirme sua senha:"); // A "confirmação" da senha dada pelo cliente

if(sen1 == sen2) {
    alert("Acesso permitido."); // Alerta caso a senha e a confirmação estejam iguais
}
else {
    alert("Senha incorreta."); // Alerta caso a senha e a confirmação não estejam iguais
}