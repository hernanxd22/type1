"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Detalle = void 0;
class Detalle {
    constructor(kmSalida = 0, kmRegreso = 0, horaSalida = 0, minutoSalida = 0, horaRegreso = 0, minutoRegreso = 0) {
        this.kmSalida = kmSalida;
        this.kmRegreso = kmRegreso;
        this.horaSalida = horaSalida;
        this.horaRegreso = horaRegreso;
        this.minutoSalida = minutoSalida;
        this.minutoRegreso = minutoRegreso;
    }
}
exports.Detalle = Detalle;
