import { Peaje } from './peaje.js';
import { actualizarUI, habilitarControles } from './funcion.js';

const peaje = new Peaje();

const btnAbrir = document.getElementById('btnAbrir');
const btnCerrar = document.getElementById('btnCerrar');
const vehiculos = ['auto', 'bus', 'camion'];

btnAbrir.addEventListener('click', () => {
  peaje.reiniciar();
  actualizarUI(peaje);
  habilitarControles(true);

  btnAbrir.disabled = true;
  btnCerrar.disabled = false;
});

btnCerrar.addEventListener('click', () => {
  habilitarControles(false);
  btnAbrir.disabled = false;
  btnCerrar.disabled = true;
});

vehiculos.forEach(tipo => {
  document.getElementById(tipo).addEventListener('click', () => {
    if (!btnCerrar.disabled) { 
      peaje.registrarPaso(tipo);
      actualizarUI(peaje);
    }
  });
});