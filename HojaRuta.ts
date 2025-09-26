import { Detalle } from "./Detalle";
import { Vehiculo } from "./Vehiculo";

export class HojaRuta{
    fecha: Date;
    numero: number;
    vehiculo?: Vehiculo;
    detalle: Detalle[]=[]

    constructor(fecha: Date, numero: number) {
    this.fecha = fecha;
    this.numero = numero;
    this.detalle = [];
  }

    agregarDetalle(detalle: Detalle): void {
    this.detalle.push(detalle);
    }

    calcularTotalKilometros(): number{
        let kmRecorrido=0;
        for(const detalle of this.detalle){
            kmRecorrido += detalle.kmRegreso - detalle.kmSalida
        }
        return kmRecorrido;
    }
}