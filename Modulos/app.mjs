import {saludar, sumar} from "./saludo.mjs";
import {Persona} from "../ClasesYobjetos/Persona.js";
import {Estudiante} from "../ClasesYobjetos/Estudiante.js";


console.log(saludar("Juan"));
console.log(sumar(5, 10));

let persona = new Persona("Maria", 30);
console.log(persona.saludar());

let estudiante = new Estudiante("Adel", 21, "isw");
console.log(estudiante.estudiar());
console.log(estudiante.verPromedio());

