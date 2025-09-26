"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var HojaRuta_1 = require("./HojaRuta");
var Vehiculo_1 = require("./Vehiculo");
var Detalle_1 = require("./Detalle");
var TestA = /** @class */ (function () {
    function TestA() {
    }
    TestA.run = function () {
        var miVehiculo = new Vehiculo_1.Vehiculo("Ayano", "Toyota", "Ranger");
        var hojaRuta1 = new HojaRuta_1.HojaRuta(new Date("2023-01-10"), 101);
        var hojaRuta2 = new HojaRuta_1.HojaRuta(new Date("2023-01-15"), 102);
        var hojaRuta3 = new HojaRuta_1.HojaRuta(new Date("2023-02-05"), 103);
        hojaRuta1.agregarDetalle(new Detalle_1.Detalle(100, 150, 8, 9, 0, 0));
        hojaRuta1.agregarDetalle(new Detalle_1.Detalle(150, 200, 10, 11, 0, 0));
        hojaRuta1.agregarDetalle(new Detalle_1.Detalle(200, 250, 12, 13, 0, 0));
        hojaRuta2.agregarDetalle(new Detalle_1.Detalle(300, 375, 8, 10, 0, 0));
        hojaRuta2.agregarDetalle(new Detalle_1.Detalle(375, 450, 11, 13, 0, 0));
        hojaRuta2.agregarDetalle(new Detalle_1.Detalle(450, 500, 14, 15, 0, 0));
        hojaRuta3.agregarDetalle(new Detalle_1.Detalle(600, 700, 9, 11, 0, 0));
        hojaRuta3.agregarDetalle(new Detalle_1.Detalle(700, 800, 12, 14, 0, 0));
        hojaRuta3.agregarDetalle(new Detalle_1.Detalle(800, 900, 15, 17, 0, 0));
        miVehiculo.addhojaruta(hojaRuta1);
        miVehiculo.addhojaruta(hojaRuta2);
        miVehiculo.addhojaruta(hojaRuta3);
        var fechaInicio = new Date("2023-01-01");
        var fechaFin = new Date("2023-01-31");
        var kilometrosTotales = miVehiculo.calcularTotalKilometrosRecorridos(fechaInicio, fechaFin);
        console.log("El veh\u00EDculo con patente ".concat(miVehiculo.patente, " recorri\u00F3 un total de ").concat(kilometrosTotales, " km entre el ").concat(fechaInicio.toLocaleDateString(), " y el ").concat(fechaFin.toLocaleDateString(), "."));
    };
    return TestA;
}());
TestA.run();
