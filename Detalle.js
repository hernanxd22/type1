"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Detalle = void 0;
var Detalle = /** @class */ (function () {
    function Detalle(kmSalida, kmRegreso, horaSalida, minutoSalida, horaRegreso, minutoRegreso) {
        if (kmSalida === void 0) { kmSalida = 0; }
        if (kmRegreso === void 0) { kmRegreso = 0; }
        if (horaSalida === void 0) { horaSalida = 0; }
        if (minutoSalida === void 0) { minutoSalida = 0; }
        if (horaRegreso === void 0) { horaRegreso = 0; }
        if (minutoRegreso === void 0) { minutoRegreso = 0; }
        this.kmSalida = kmSalida;
        this.kmRegreso = kmRegreso;
        this.horaSalida = horaSalida;
        this.horaRegreso = horaRegreso;
        this.minutoSalida = minutoSalida;
        this.minutoRegreso = minutoRegreso;
    }
    return Detalle;
}());
exports.Detalle = Detalle;
