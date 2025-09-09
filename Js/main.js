import { Peaje } from "./peaje.js";
import { UI } from "./ui.js";

const peaje = new Peaje();
const ui = new UI();

// Al iniciar, deshabilitar controles
ui.habilitarControles(false);
ui.actualizar(peaje.obtenerDatos());

// Eventos
ui.btnAbrir.addEventListener("click", () => {
  peaje.reiniciar();
  ui.actualizar(peaje.obtenerDatos());
  ui.habilitarControles(true);
});

ui.btnCerrar.addEventListener("click", () => {
  ui.habilitarControles(false);
});

ui.btnAuto.addEventListener("click", () => {
  peaje.registrarAuto();
  ui.actualizar(peaje.obtenerDatos());
});

ui.btnBus.addEventListener("click", () => {
  peaje.registrarBus();
  ui.actualizar(peaje.obtenerDatos());
});

ui.btnCamion.addEventListener("click", () => {
  peaje.registrarCamion();
  ui.actualizar(peaje.obtenerDatos());
});