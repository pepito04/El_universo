function quizI(){
    window.location.href = "./html/quizIndex.html";
}

function quizE(){
    window.location.href = "quizEstrellas.html";
}

function quizP(){
    window.location.href = "quizPlanetas.html";
}

function quizA(){
    window.location.href = "quizAsteroides.html";
}

function quizSS(){
    window.location.href = "quizSistemaSolar.html";
}

function quizAN(){
    window.location.href = "quizANegros.html";
}

function quizG(){
    window.location.href = "quizGalaxias.html";
}

function pagPrincipal(){
    window.location.href = "../index.html";
}


function reiniciar(){
    correctas = 0;
    incorrectas = 0,
    resultadoF = 0;
    document.getElementById("nivel").innerHTML = "1";
}
//array con las respuestas correctas
var correctasIndex=[2,1,2,3,2];
var correctasEstrellas=[3,1,2,1,3];
var correctasPlanetas=[2,1,1,3,2];
var correctasAsteroides=[1,2,2,1,3];
var correctasSistemaSolar=[2,1,3,3,1];
var correctasANegros=[2,2,2,3,2];
var correctasGalaxias=[3,2,2,1,3];

//array con las opciones del usuario
var opcionesUsu = [];
var correctas=0;
var incorrectas=0;


function respuestaI(numP, select){
    opcionesUsu[numP]=select.value;
};

function corregirI(){
    correctas=0;
    incorrectas=0; 
    for(i=0; i<correctasIndex.length; i++){
        if(correctasIndex[i]==opcionesUsu[i]){
            correctas ++;
        }
        else{
            incorrectas ++;
        }
    }
    var resultadoF = (correctas * 10) + (incorrectas * -2);
    document.getElementById('resultado').innerHTML = resultadoF;
    let opcionesV = document.getElementsByClassName('true')
    for (i=0; i<opcionesV.length; i++){
        opcionesV[i].style.color='green';
        
    }
    let opcionesF = document.getElementsByClassName('false');
    for (i=0; i<opcionesF.length; i++){
        opcionesF[i].style.color='red';
    }
}

function corregirE(){
    correctas=0;
    incorrectas=0; 
    for(i=0; i<correctasEstrellas.length; i++){
        if(correctasEstrellas[i]==opcionesUsu[i]){
            correctas ++;
        }
        else{
            incorrectas ++;
        }
    }
    var resultadoF = (correctas * 10) + (incorrectas * -2);
    document.getElementById('resultado').innerHTML = resultadoF;
    let opcionesV = document.getElementsByClassName('true')
    for (i=0; i<opcionesV.length; i++){
        opcionesV[i].style.color='green';
        
    }
    let opcionesF = document.getElementsByClassName('false');
    for (i=0; i<opcionesF.length; i++){
        opcionesF[i].style.color='red';
    }
}

function corregirP(){
    correctas=0;
    incorrectas=0; 
    for(i=0; i<correctasPlanetas.length; i++){
        if(correctasPlanetas[i]==opcionesUsu[i]){
            correctas ++;
        }
        else{
            incorrectas ++;
        }
    }
    var resultadoF = (correctas * 10) + (incorrectas * -2);
    document.getElementById('resultado').innerHTML = resultadoF;
    let opcionesV = document.getElementsByClassName('true')
    for (i=0; i<opcionesV.length; i++){
        opcionesV[i].style.color='green';
        
    }
    let opcionesF = document.getElementsByClassName('false');
    for (i=0; i<opcionesF.length; i++){
        opcionesF[i].style.color='red';
    }
}

function corregirA(){
    correctas=0;
    incorrectas=0; 
    for(i=0; i<correctasAsteroides.length; i++){
        if(correctasAsteroides[i]==opcionesUsu[i]){
            correctas ++;
        }
        else{
            incorrectas ++;
        }
    }
    var resultadoF = (correctas * 10) + (incorrectas * -2);
    document.getElementById('resultado').innerHTML = resultadoF;
    let opcionesV = document.getElementsByClassName('true')
    for (i=0; i<opcionesV.length; i++){
        opcionesV[i].style.color='green';
        
    }
    let opcionesF = document.getElementsByClassName('false');
    for (i=0; i<opcionesF.length; i++){
        opcionesF[i].style.color='red';
    }
}

function corregirSS(){
    correctas=0;
    incorrectas=0; 
    for(i=0; i<correctasSistemaSolar.length; i++){
        if(correctasSistemaSolar[i]==opcionesUsu[i]){
            correctas ++;
        }
        else{
            incorrectas ++;
        }
    }
    var resultadoF = (correctas * 10) + (incorrectas * -2);
    document.getElementById('resultado').innerHTML = resultadoF;
    let opcionesV = document.getElementsByClassName('true')
    for (i=0; i<opcionesV.length; i++){
        opcionesV[i].style.color='green';
        
    }
    let opcionesF = document.getElementsByClassName('false');
    for (i=0; i<opcionesF.length; i++){
        opcionesF[i].style.color='red';
    }
}

function corregirAN(){
    correctas=0;
    incorrectas=0; 
    for(i=0; i<correctasANegros.length; i++){
        if(correctasANegros[i]==opcionesUsu[i]){
            correctas ++;
        }
        else{
            incorrectas ++;
        }
    }
    var resultadoF = (correctas * 10) + (incorrectas * -2);
    document.getElementById('resultado').innerHTML = resultadoF;
    let opcionesV = document.getElementsByClassName('true');
    for (i=0; i<opcionesV.length; i++){
        opcionesV[i].style.color='green';
    }
    let opcionesF = document.getElementsByClassName('false');
    for (i=0; i<opcionesF.length; i++){
        opcionesF[i].style.color='red';
    }
}

function corregirG(){
    correctas=0;
    incorrectas=0; 
    for(i=0; i<correctasGalaxias.length; i++){
        if(correctasGalaxias[i]==opcionesUsu[i]){
            correctas ++;
        }
        else{
            incorrectas ++;
        }
    }
    var resultadoF = (correctas * 10) + (incorrectas * -2);
    document.getElementById('resultado').innerHTML = resultadoF;
    let opcionesV = document.getElementsByClassName('true')
    for (i=0; i<opcionesV.length; i++){
        opcionesV[i].style.color='green';
        
    }
    let opcionesF = document.getElementsByClassName('false');
    for (i=0; i<opcionesF.length; i++){
        opcionesF[i].style.color='red';
    }
}