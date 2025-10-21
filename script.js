const numero1 = document.querySelector ("#numero1");
const numero2 = document.querySelector ("#numero2");
const seletor = document.querySelector ("#operaçao");
let resposta = document.querySelector("#resposta");

seletor.addEventListener("change",calculo);
numero1.addEventListener("keyup",calculo);
numero2.addEventListener("keyup",calculo);

function calculo (){
    if(numero1.value==="" || numero2.value===""){
        resposta.innerHTML = "";
        setTimeout(()=>{ resposta.innerHTML = "";
        },3000)}
    else{
        const valor1 = parseInt(numero1.value);
        const valor2 = parseInt(numero2.value);
        const operaçao = seletor.value;
        if(operaçao==="somar")
        resposta.innerHTML = valor1 + valor2;
        if(operaçao==="subtrair")
        resposta.innerHTML = valor1 - valor2;
        if(operaçao==="multiplicar")
        resposta.innerHTML = valor1 * valor2;
        if(operaçao==="dividir")
        resposta.innerHTML = valor1 / valor2;
    }
}

