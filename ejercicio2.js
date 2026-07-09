

let nombre = "jose";
let edad = 60;
let plan = 1;

let valorPlan;
let nombrePlan;

switch (plan) {
    case 1:
        valorPlan = 80000;
        nombrePlan = "Básico";
        break;
    case 2:
        valorPlan = 130000;
        nombrePlan = "Estándar";
        break;
    case 3:
        valorPlan = 200000;
        nombrePlan = "Premium";
        break;
    default:
        console.log("Opción no válida");
}

if (valorPlan) {
    let descuento = 0;

    if (edad < 18) {
        descuento = valorPlan * 0.20;
    } else if (edad >= 60 && edad <= 99) {
        descuento = valorPlan * 0.30;
    }

    let total = valorPlan - descuento;

    console.log("Nombre:", nombre);
    console.log("Plan:", nombrePlan);
    console.log("Descuento: $" + descuento.toLocaleString("es-CO"));
    console.log("Valor final: $" + total.toLocaleString("es-CO"));
}