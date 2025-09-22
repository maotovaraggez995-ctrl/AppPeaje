export function actualizarUI(peaje) {
  document.getElementById('contAuto').value = peaje.contadores.auto;
  document.getElementById('contBus').value = peaje.contadores.bus;
  document.getElementById('contCamion').value = peaje.contadores.camion;
  document.getElementById('total').value = peaje.total;
}

export function habilitarControles(habilitar) {
  document.getElementById('auto').disabled = !habilitar;
  document.getElementById('bus').disabled = !habilitar;
  document.getElementById('camion').disabled = !habilitar;
}