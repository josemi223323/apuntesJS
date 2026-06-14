function alertarDatos() {
    let naturalezaInput = document.getElementById("naturaleza")
    let espacioInput = document.getElementById("espacio");
    let ciudadInput = document.getElementById("ciudad");
    let naturaleza = naturalezaInput.checked;
    let espacio = espacioInput.checked;
    let ciudad = ciudadInput.checked;
    if (naturaleza && espacio && ciudad || (naturaleza && ciudad)) {
        alert("aclarate")
    } else if (ciudad || (ciudad && espacio)) {
        alert("no es para ti");
    } else if (naturaleza || (naturaleza && espacio)) {
        alert("alquila una carvana")
    }
    let resultado = document.getElementById("resultado");
    let texto = document.createElement("p");
     let textoBuscado = document.getElementById("idTexto");
    texto.id = "idTexto"
    if ((naturaleza || espacio || ciudad) && !(resultado.contains(textoBuscado))) {
        texto.innerText = "Ponte en contacto con nosotros para mayor información.Estamos en C / Hierro nº4 Salamanca o en el teléfono 923654321";
        resultado.appendChild(texto);

    }else if(naturaleza == false && espacio == false && ciudad == false){
        resultado.removeChild(textoBuscado);
    }

}
function cambiarEstilos(){
    let info = document.getElementById("info1");
    let info2 = document.getElementById("info2");
    let h1Evento = document.getElementsByTagName("h1")[0];
    info.classList.add("estiloInfos");
    info.classList.add("estiloInfo1");
    info2.classList.add("estiloInfos");
    h1Evento.removeAttribute("onclick");

}