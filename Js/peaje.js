export class Peaje {
  constructor() {
    this.autos = 0;
    this.buses = 0;
    this.camiones = 0;
    this.total = 0;
  }

  reiniciar() {
    this.autos = 0;
    this.buses = 0;
    this.camiones = 0;
    this.total = 0;
  }

  registrarAuto() {
    this.autos++;
    this.total += 5000;
  }

  registrarBus() {
    this.buses++;
    this.total += 10000;
  }

  registrarCamion() {
    this.camiones++;
    this.total += 15000;
  }

  obtenerDatos() {
    return {
      autos: this.autos,
      buses: this.buses,
      camiones: this.camiones,
      total: this.total
    };
  }
}