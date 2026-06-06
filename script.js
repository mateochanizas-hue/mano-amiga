function mostrarMensaje(){

    document.getElementById("mensaje").innerHTML =
    " Gracias por querer ayudar a nuestra comunidad.";

}

function registrarDonacion(){

    let nombre = document.getElementById("nombre").value;
    let tipo = document.getElementById("tipo").value;

    if(nombre === ""){
        alert("Por favor escribe tu nombre.");
    }
    else{
        document.getElementById("resultado").innerHTML =
        nombre + ", tu donación de " + tipo + " ha sido registrada. ¡Gracias!";
    }

}