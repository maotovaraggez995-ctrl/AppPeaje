export const tarifas = {
  auto: 5000,
  bus: 10000,
  camion: 15000
};

export class Peaje {
  constructor() {
    this.contadores = { auto: 0, bus: 0, camion: 0 };
    this.total = 0;
  }

  registrarPaso(tipo) {
    this.contadores[tipo]++;
    this.total += tarifas[tipo];
  }

  reiniciar() {
    this.contadores = { auto: 0, bus: 0, camion: 0 };
    this.total = 0;
  }
}