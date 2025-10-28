import { Carrito } from '../domain/Carrito.js';
import { ItemCarrito } from '../domain/ItemCarrito.js';

export class Tienda {
  constructor(nombre, catalogo) {
    this.nombre = nombre;
    this.catalogo = catalogo;
    this.carrito = new Carrito();
    this.ventas = []; 
  }

  agregarProducto(producto) {
    this.catalogo.agregar(producto);
  }

  agregarAlCarritoPorId(id, cantidad = 1) {
    const producto = this.catalogo.buscarPorId(id);
    if (!producto) {
      throw new Error(`Producto con ID ${id} no encontrado`);
    }
    this.carrito.agregar(producto, cantidad);
    return producto;
  }

  finalizarCompra(cliente) {
    const itemsCompra = this.carrito.items();
    if (itemsCompra.length === 0) {
      throw new Error("El carrito está vacío");
    }

    // Crear copias de los items para el historial
    const itemsParaHistorial = itemsCompra.map(item => 
      new ItemCarrito(item.producto, item.cantidad)
    );

    cliente.agregarCompra(itemsParaHistorial);
    
    // Agregar a ventas
    itemsParaHistorial.forEach(item => {
      this.ventas.push(item);
    });
    
    const totalCompra = this.carrito.total();
    this.carrito.vaciar();
    
    return totalCompra;
  }

  // Otener resumen de ventas
  obtenerResumenVentas() {
    const resumen = {};
    this.ventas.forEach(item => {
      const productoId = item.producto.id;
      if (!resumen[productoId]) {
        resumen[productoId] = {
          producto: item.producto,
          cantidadTotal: 0,
          totalVendido: 0
        };
      }
      resumen[productoId].cantidadTotal += item.cantidad;
      resumen[productoId].totalVendido += item.subtotal();
    });
    return Object.values(resumen);
  }
}