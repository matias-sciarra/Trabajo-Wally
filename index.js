import { generarEspacio } from "./busqueda.js";
let Nombres = generarEspacio(100)
console.log(Nombres)

for (let i = 0; i < Nombres.length; i++){
    if (Nombres[i] === "Wally"){
        console.log("Encontramos a Wally en la pocisión " + i)
    }     
    else if (Nombres[i][0] === "W"){
        console.log("Encontramos un nombre con W: "  + Nombres[i] + " en la posición " + i);
    } 
    else if (Nombres[i].includes("ll")){
        console.log("Encontramos un nombre con ll:" + Nombres[i] + " en la posicion " + i)
    }
}       
