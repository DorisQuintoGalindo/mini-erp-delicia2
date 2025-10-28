import { ItemCarrito } from './ItemCarrito.js';

export class Carrito {
  #items = new Map();

  agregar(producto, cantidad = 1) {
    if (cantidad <= 0) {
      throw new Error("La cantidad debe ser mayor a 0");
    }

    const id = producto.id;
    if (this.#items.has(id)) {
      const itemExistente = this.#items.get(id);
      itemExistente.cantidad += cantidad;
    } else {
      this.#items.set(id, new ItemCarrito(producto, cantidad));
    }
  }

  eliminarPorId(id) {
    return this.#items.delete(id);
  }

  vaciar() {
    this.#items.clear();
  }

  items() {
    return Array.from(this.#items.values());
  }

  subtotal() {
    return this.items().reduce((total, item) => total + item.subtotal(), 0);
  }

  descuentoEscalonado() {
    const subtotal = this.subtotal();
    if (subtotal >= 100) return subtotal * 0.15;
    if (subtotal >= 50) return subtotal * 0.10;
    if (subtotal >= 20) return subtotal * 0.05;
    return 0;
  }

  igv() {
    return (this.subtotal() - this.descuentoEscalonado()) * 0.18;
  }

  total() {
    return this.subtotal() - this.descuentoEscalonado() + this.igv();
  }

  cantidadTotalItems() {
    return this.items().reduce((total, item) => total + item.cantidad, 0);
  }
}