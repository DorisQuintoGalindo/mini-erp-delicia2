export class ItemCarrito {
  constructor(producto, cantidad = 1) {
    this.producto = producto;
    this.cantidad = cantidad;
  }

  subtotal() {
    return this.producto.precio * this.cantidad;
  }

  toJSON() {
    return {
      producto: this.producto.toJSON(),
      cantidad: this.cantidad,
      subtotal: this.subtotal()
    };
  }
}