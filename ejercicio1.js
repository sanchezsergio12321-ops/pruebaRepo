let nombre = "Juan";
let pesopaquete = 1.9;
let ciudad = "Popayan";

console.log(`Nombre: ${nombre}`);
console.log(`Ciudad: ${ciudad}`);

if (pesopaquete < 2) {
    console.log(`El valor del envío es de $8.000. Su peso es de ${pesopaquete} kg`);
} else if (pesopaquete >= 2 && pesopaquete < 8) {
    console.log(`El valor del envío es de $15.000. Su peso es de ${pesopaquete} kg`);
}