let frase = "VALERIA ITZEL PÉREZ PONCE";
let vocales = ["a", "á", "e", "é", "i", "í", "o", "ó", "u", "ú"];
let contadorVocales = 0;

function contarVocales(palabra) {
    frase = palabra.toLowerCase();

    for (let i = 0; i < frase.length; i++) {
        for (let v = 0; v < vocales.length; v++) {
            if (frase[i] === vocales[v]) {
                contadorVocales++;
            } //if
        } // for anidado

    } // cierre de llave for

    return contadorVocales;
} //contarVocales


console.log("Palabra", frase)
console.log("Total de vocales en la palabra:", contarVocales(frase));

