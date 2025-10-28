export class Cliente {
  constructor(nombre) {
    this.nombre = nombre;
    this.historial = [];
  }

  agregarCompra(items) {
    this.historial.push(...items);
  }

  totalGastado() {
    return this.historial.reduce((total, item) => total + item.subtotal(), 0);
  }
}