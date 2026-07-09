let estudiantes = [
    { nombre: "Juan", nota: 4.5 },
    { nombre: "Ana", nota: 3.2 },
    { nombre: "Luis", nota: 2.8 },
    { nombre: "María", nota: 5.0 },
    { nombre: "Pedro", nota: 3.7 },
    { nombre: "Sofía", nota: 4.0 }
];

let suma = 0;
let aprobados = 0;
let notaAlta = 0;
let notaBaja = 5;

for (const estudiante of estudiantes) {
    let estado = estudiante.nota >= 3.5 ? "APROBADO" : "REPROBADO";

    console.log(estudiante.nombre, "-", estudiante.nota, "-", estado);

    suma += estudiante.nota;

    if (estudiante.nota > notaAlta) {
        notaAlta = estudiante.nota;
    }

    if (estudiante.nota < notaBaja) {
        notaBaja = estudiante.nota;
    }

    if (estudiante.nota >= 3.5) {
        aprobados++;
    }
}

let promedio = suma / estudiantes.length;

console.log("Promedio del grupo:", promedio.toFixed(2));
console.log("Nota más alta:", notaAlta);
console.log("Nota más baja:", notaBaja);
console.log("Estudiantes aprobados:", aprobados);