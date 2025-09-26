import { HojaRuta } from "./HojaRuta";

export class Vehiculo{
    patente:string;
    marca:string;
    modelo:string;
    hojaRuta: HojaRuta[]= [];

    constructor(patente = "", marca = "", modelo = "") {
    this.patente = patente;
    this.marca = marca;
    this.modelo = modelo;
    this.hojaRuta = [];
    }

    addhojaruta(hojaruta: HojaRuta): void{
        this.hojaRuta.push(hojaruta);
    }


    calcularTotalKilometrosRecorridos (fechaDesde: Date, fechaHasta: Date): number{
        let totalKilometros=0;
        for(const hojaRuta of this.hojaRuta){
            if (hojaRuta.fecha >= fechaDesde && hojaRuta.fecha <= fechaHasta) {
                totalKilometros += hojaRuta.calcularTotalKilometros();
            }
        }
        return totalKilometros;
    }
  
}   