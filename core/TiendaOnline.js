import { Tienda } from './Tienda.js';

export class TiendaOnline extends Tienda {
  calcularEnvio(subtotal) {
    if (subtotal > 50) return 0;
    return 8.00;
  }

  finalizarCompra(cliente) {
    const subtotal = this.carrito.subtotal();
    const envio = this.calcularEnvio(subtotal);
    const totalTienda = super.finalizarCompra(cliente);
    
    return {
      subtotal,
      envio,
      total: totalTienda + envio
    };
  }
}