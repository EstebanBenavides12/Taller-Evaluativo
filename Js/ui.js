export class UI {
  constructor() {
    this.btnAbrir = document.getElementById("abrirPeaje");
    this.btnCerrar = document.getElementById("cerrarPeaje");

    this.btnAuto = document.getElementById("btnAuto");
    this.btnBus = document.getElementById("btnBus");
    this.btnCamion = document.getElementById("btnCamion");

    this.txtAutos = document.getElementById("txtAutos");
    this.txtBuses = document.getElementById("txtBuses");
    this.txtCamiones = document.getElementById("txtCamiones");
    this.txtTotal = document.getElementById("txtTotal");
  }

  habilitarControles(habilitar) {
    this.btnAuto.disabled = !habilitar;
    this.btnBus.disabled = !habilitar;
    this.btnCamion.disabled = !habilitar;
    this.btnAbrir.disabled = habilitar;
    this.btnCerrar.disabled = !habilitar;
  }

  actualizar(datos) {
    this.txtAutos.value = datos.autos;
    this.txtBuses.value = datos.buses;
    this.txtCamiones.value = datos.camiones;
    this.txtTotal.value = `$${datos.total}`;
  }
}