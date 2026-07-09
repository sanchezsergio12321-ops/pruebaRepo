const ventas = [
    {dia: "Lunes", vendedor: "Juan", unidades: 12, totalVendido: 250000},
    {dia: "Martes", vendedor: "Ana", unidades: 8, totalVendido: 180000},
    {dia: "Miércoles", vendedor: "Luis", unidades: 15, totalVendido: 300000},
    {dia: "Jueves", vendedor: "María", unidades: 9, totalVendido: 190000},
    {dia: "Viernes", vendedor: "Pedro", unidades: 13, totalVendido: 270000}
];

function totalSemana() {
    return ventas.reduce((a, b) => a + b.totalVendido, 0);
}

function mejorDia() {
    return ventas.reduce((a, b) => a.totalVendido > b.totalVendido ? a : b);
}

function diasMayores() {
    return ventas.filter(venta => venta.unidades > 10);
}

function reporte() {
    console.log("Total semana: $" + totalSemana());

    let mayor = mejorDia();
    console.log("Mayor venta:", mayor.dia, mayor.totalVendido);

    console.log("Más de 10 unidades:");
    for (const venta of diasMayores()) {
        console.log(venta.dia, venta.unidades);
    }
}

reporte();