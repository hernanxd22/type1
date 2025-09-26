"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HojaRuta = void 0;
var HojaRuta = /** @class */ (function () {
    function HojaRuta(fecha, numero) {
        this.detalle = [];
        this.fecha = fecha;
        this.numero = numero;
        this.detalle = [];
    }
    HojaRuta.prototype.agregarDetalle = function (detalle) {
        this.detalle.push(detalle);
    };
    HojaRuta.prototype.calcularTotalKilometros = function () {
        var kmRecorrido = 0;
        for (var _i = 0, _a = this.detalle; _i < _a.length; _i++) {
            var detalle = _a[_i];
            kmRecorrido += detalle.kmRegreso - detalle.kmSalida;
        }
        return kmRecorrido;
    };
    return HojaRuta;
}());
exports.HojaRuta = HojaRuta;
