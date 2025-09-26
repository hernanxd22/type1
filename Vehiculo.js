"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Vehiculo = void 0;
var Vehiculo = /** @class */ (function () {
    function Vehiculo(patente, marca, modelo) {
        if (patente === void 0) { patente = ""; }
        if (marca === void 0) { marca = ""; }
        if (modelo === void 0) { modelo = ""; }
        this.hojaRuta = [];
        this.patente = patente;
        this.marca = marca;
        this.modelo = modelo;
        this.hojaRuta = [];
    }
    Vehiculo.prototype.addhojaruta = function (hojaruta) {
        this.hojaRuta.push(hojaruta);
    };
    Vehiculo.prototype.calcularTotalKilometrosRecorridos = function (fechaDesde, fechaHasta) {
        var totalKilometros = 0;
        for (var _i = 0, _a = this.hojaRuta; _i < _a.length; _i++) {
            var hojaRuta = _a[_i];
            if (hojaRuta.fecha >= fechaDesde && hojaRuta.fecha <= fechaHasta) {
                totalKilometros += hojaRuta.calcularTotalKilometros();
            }
        }
        return totalKilometros;
    };
    return Vehiculo;
}());
exports.Vehiculo = Vehiculo;
