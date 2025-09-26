import { HojaRuta } from "./HojaRuta";
import { Vehiculo } from "./Vehiculo";
import { Detalle } from "./Detalle";
class TestA{
    public static run(): void{
        const miVehiculo= new Vehiculo("Ayano","Toyota","Ranger");
        
        const hojaRuta1 = new HojaRuta(new Date("2023-01-10"), 101);
        const hojaRuta2 = new HojaRuta(new Date("2023-01-15"), 102);
        const hojaRuta3 = new HojaRuta(new Date("2023-02-05"), 103);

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

        const fechaInicio = new Date("2023-01-01");
        const fechaFin = new Date("2023-01-31");
        const kilometrosTotales = miVehiculo.calcularTotalKilometrosRecorridos(fechaInicio, fechaFin);

         const mensaje=`El vehículo con patente ${miVehiculo.patente} recorrió un total de ${kilometrosTotales} km entre el ${fechaInicio.toLocaleDateString()} y el ${fechaFin.toLocaleDateString()}.`;

          const resultadosDiv = document.getElementById("resultados");
          if (resultadosDiv) {
            resultadosDiv.innerHTML = `
                <h2>✅ Resultados del Test A</h2>
                <p>${mensaje}</p>
                <hr>
                <p>Cálculo: ${hojaRuta1.calcularTotalKilometros()} km (H.R. 1) + ${hojaRuta2.calcularTotalKilometros()} km (H.R. 2)</p>
            `;
        } else {
            console.log(mensaje);
        }
    }   
}
TestA.run();
