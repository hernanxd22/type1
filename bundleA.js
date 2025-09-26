"use strict";
(() => {
  // HojaRuta.ts
  var HojaRuta = class {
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
  };

  // Vehiculo.ts
  var Vehiculo = class {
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
  };

  // Detalle.ts
  var Detalle = class {
    constructor(kmSalida = 0, kmRegreso = 0, horaSalida = 0, minutoSalida = 0, horaRegreso = 0, minutoRegreso = 0) {
      this.kmSalida = kmSalida;
      this.kmRegreso = kmRegreso;
      this.horaSalida = horaSalida;
      this.horaRegreso = horaRegreso;
      this.minutoSalida = minutoSalida;
      this.minutoRegreso = minutoRegreso;
    }
  };

  // TestA.ts
  var TestA = class {
    static run() {
      const miVehiculo = new Vehiculo("Ayano", "Toyota", "Ranger");
      const hojaRuta1 = new HojaRuta(/* @__PURE__ */ new Date("2023-01-10"), 101);
      const hojaRuta2 = new HojaRuta(/* @__PURE__ */ new Date("2023-01-15"), 102);
      const hojaRuta3 = new HojaRuta(/* @__PURE__ */ new Date("2023-02-05"), 103);
      hojaRuta1.agregarDetalle(new Detalle(100, 150, 8, 9, 0, 0));
      hojaRuta1.agregarDetalle(new Detalle(150, 200, 10, 11, 0, 0));
      hojaRuta1.agregarDetalle(new Detalle(200, 250, 12, 13, 0, 0));
      hojaRuta2.agregarDetalle(new Detalle(300, 375, 8, 10, 0, 0));
      hojaRuta2.agregarDetalle(new Detalle(375, 450, 11, 13, 0, 0));
      hojaRuta2.agregarDetalle(new Detalle(450, 500, 14, 15, 0, 0));
      hojaRuta3.agregarDetalle(new Detalle(600, 700, 9, 11, 0, 0));
      hojaRuta3.agregarDetalle(new Detalle(700, 800, 12, 14, 0, 0));
      hojaRuta3.agregarDetalle(new Detalle(800, 900, 15, 17, 0, 0));
      miVehiculo.addhojaruta(hojaRuta1);
      miVehiculo.addhojaruta(hojaRuta2);
      miVehiculo.addhojaruta(hojaRuta3);
      const fechaInicio = /* @__PURE__ */ new Date("2023-01-01");
      const fechaFin = /* @__PURE__ */ new Date("2023-01-31");
      const kilometrosTotales = miVehiculo.calcularTotalKilometrosRecorridos(fechaInicio, fechaFin);
      console.log(`El veh\xEDculo con patente ${miVehiculo.patente} recorri\xF3 un total de ${kilometrosTotales} km entre el ${fechaInicio.toLocaleDateString()} y el ${fechaFin.toLocaleDateString()}.`);
    }
  };
  TestA.run();
})();
