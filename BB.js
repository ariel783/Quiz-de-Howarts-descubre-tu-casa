// ==========================================
// W1 → W2
// ==========================================

function H(){

    let variable = document.getElementById("Har").value;

    localStorage.setItem("Har", variable);

    // Iniciar puntos
    localStorage.setItem("Gry", 0);
    localStorage.setItem("Rey", 0);
    localStorage.setItem("Huf", 0);
    localStorage.setItem("Sly", 0);

    window.location = "W2.html";
}


// ==========================================
// W2 → W3
// ==========================================

function L(){

    window.location = "W3.html";
}


// ==========================================
// W3 → W4
// ==========================================

function R(){

    if(contar()){

        window.location = "W4.html";

    }

}


// ==========================================
// W4 → W5
// ==========================================

function A(){

    if(contar()){

        window.location = "W5.html";

    }

}


// ==========================================
// W5 → W6
// ==========================================

function S(){

    if(contar()){

        window.location = "W6.html";

    }

}


// ==========================================
// W6 → W7
// ==========================================

function G(){

    if(contar()){

        window.location = "W7.html";

    }

}


// ==========================================
// W7 → FINAL
// ==========================================

function Resultado(){

    if(contar()){

        window.location = "Final.html";

    }

}


// ==========================================
// SELECCIONAR RESPUESTA
// ==========================================

function ANI(id, parameter_res){

    // Quitar selección de todos los botones
    document.querySelectorAll("button").forEach(function(AE){

        AE.classList.remove("seleccionado");

    });

    // Seleccionar botón
    document.getElementById(id).classList.add("seleccionado");

    // Guardar respuesta
    localStorage.setItem("parameter_res", parameter_res);
}







// ==========================================
// CONTAR PUNTOS
// ==========================================

function contar(){

    // Obtener respuesta
    let respuesta = localStorage.getItem("parameter_res");


    // Si no seleccionó nada
    if(respuesta == null){

        alert("Selecciona una respuesta antes de continuar.");

        return false;

    }


    // ======================================
    // RESPUESTA A → GRYFFINDOR
    // ======================================

    if(respuesta == "A"){

        let puntos = Number(localStorage.getItem("Gry"));

        puntos++;

        localStorage.setItem("Gry", puntos);

    }


    // ======================================
    // RESPUESTA B → RAVENCLAW
    // ======================================

    if(respuesta == "B"){

        let puntos = Number(localStorage.getItem("Rey"));

        puntos++;

        localStorage.setItem("Rey", puntos);

    }


    // ======================================
    // RESPUESTA C → HUFFLEPUFF
    // ======================================

    if(respuesta == "C"){

        let puntos = Number(localStorage.getItem("Huf"));

        puntos++;

        localStorage.setItem("Huf", puntos);

    }


    // ======================================
    // RESPUESTA D → SLYTHERIN
    // ======================================

    if(respuesta == "D"){

        let puntos = Number(localStorage.getItem("Sly"));

        puntos++;

        localStorage.setItem("Sly", puntos);

    }


    // Borrar respuesta para que no
    // se vuelva a contar
    localStorage.removeItem("parameter_res");

    return true;
}


// ==========================================
// MOSTRAR RESULTADO FINAL
// ==========================================

function mostrarResultado(){
let Masolator=localStorage.getItem("Har")
document.getElementById("Nombre").innerHTML= Masolator+ " terminaste tu quiz"
    // Obtener puntos
    let Gry = Number(localStorage.getItem("Gry"));
    let Rey = Number(localStorage.getItem("Rey"));
    let Huf = Number(localStorage.getItem("Huf"));
    let Sly = Number(localStorage.getItem("Sly"));


    // Encontrar el número mayor
    let mayor = Math.max(
        Gry,
        Rey,
        Huf,
        Sly
    );


    // Buscar el elemento del resultado
    let resultado =
    document.getElementById("FD");


    // ======================================
    // MOSTRAR CASA
    // ======================================

    if(mayor == Gry){

        resultado.innerHTML =
            "🦁 ¡Eres de Gryffindor!";

    }

    else if(mayor == Rey){

        resultado.innerHTML =
            "🦅 ¡Eres de Ravenclaw!";

    }

    else if(mayor == Huf){

        resultado.innerHTML =
            "🦡 ¡Eres de Hufflepuff!";

    }

    else if(mayor == Sly){

        resultado.innerHTML =
            "🐍 ¡Eres de Slytherin!";

    }

}