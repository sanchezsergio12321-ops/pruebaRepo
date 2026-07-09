function procesarRetiro(nombre, saldo, retiro) {

    if (retiro <= 0) {
        return { mensaje: "El monto debe ser mayor a cero" };
    }

    if (saldo >= retiro) {
        return {
            saldoAnterior: saldo,
            retiro: retiro,
            nuevoSaldo: saldo - retiro
        };
    } else {
        return {
            falta: retiro - saldo
        };
    }
}

const nombre = "Juan";
const saldo = 500000;
const retiro = 200000;

const resultado = procesarRetiro(nombre, saldo, retiro);

if (resultado.mensaje) {
    console.log(resultado.mensaje);
} else if (resultado.nuevoSaldo) {
    console.log("Asociado: " + nombre);
    console.log("Saldo anterior: $" + resultado.saldoAnterior.toLocaleString("es-CO"));
    console.log("Monto retirado: $" + resultado.retiro.toLocaleString("es-CO"));
    console.log("Nuevo saldo: $" + resultado.nuevoSaldo.toLocaleString("es-CO"));
} else {
    console.log("Saldo insuficiente.");
    console.log("Le faltan: $" + resultado.falta.toLocaleString("es-CO"));
}