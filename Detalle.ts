import { HojaRuta } from "./HojaRuta";

export class Detalle{
    kmSalida: number;
    kmRegreso: number;
    horaSalida: number;
    horaRegreso: number;
    minutoSalida: number;
    minutoRegreso:number;
    hojaruta?: HojaRuta;

    
    constructor(kmSalida = 0, kmRegreso = 0, horaSalida = 0, minutoSalida = 0, horaRegreso = 0, minutoRegreso = 0) {
    this.kmSalida = kmSalida;
    this.kmRegreso = kmRegreso;
    this.horaSalida = horaSalida;
    this.horaRegreso = horaRegreso;
    this.minutoSalida = minutoSalida;
    this.minutoRegreso = minutoRegreso;
  }
}