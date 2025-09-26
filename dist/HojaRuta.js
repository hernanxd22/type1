"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HojaRuta = void 0;
class HojaRuta {
    constructor(fecha, numero) {
        this.detalle = [];
        this.fecha = fecha;
        this.numero = numero;
        this.detalle = [];
    }
    agregarDetalle(detalle) {
        this.detalle.push(detalle);
    }
    calcularTotalKilometros() {
        let kmRecorrido = 0;
        for (const detalle of this.detalle) {
            kmRecorrido += detalle.kmRegreso - detalle.kmSalida;
        }
        return kmRecorrido;
    }
}
exports.HojaRuta = HojaRuta;
