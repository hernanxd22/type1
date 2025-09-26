"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Vehiculo = void 0;
class Vehiculo {
    constructor(patente = "", marca = "", modelo = "") {
        this.hojaRuta = [];
        this.patente = patente;
        this.marca = marca;
        this.modelo = modelo;
        this.hojaRuta = [];
    }
    addhojaruta(hojaruta) {
        this.hojaRuta.push(hojaruta);
    }
    calcularTotalKilometrosRecorridos(fechaDesde, fechaHasta) {
        let totalKilometros = 0;
        for (const hojaRuta of this.hojaRuta) {
            if (hojaRuta.fecha >= fechaDesde && hojaRuta.fecha <= fechaHasta) {
                totalKilometros += hojaRuta.calcularTotalKilometros();
            }
        }
        return totalKilometros;
    }
}
exports.Vehiculo = Vehiculo;
