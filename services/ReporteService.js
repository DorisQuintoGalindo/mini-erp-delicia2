import chalk from 'chalk';

export class ReporteService {
  static topMasCaros(catalogo, n = 3) {
    const topProductos = catalogo.topMasCaros(n);
    
    console.log(chalk.yellow.bold(`╔════════════════════════════════╗`));
    console.log(chalk.yellow.bold(`║     TOP ${n} MÁS CAROS          ║`));
    console.log(chalk.yellow.bold(`╚════════════════════════════════╝`));
    
    topProductos.forEach((producto, index) => {
      const lugar = index + 1;
      const emoji = lugar === 1 ? "🥇" : lugar === 2 ? "🥈" : "🥉";
      console.log(chalk.white(`${emoji} ${producto.nombre.padEnd(25)} - ${producto.precioFormateado()}`));
    });
  }

  static masVendidos(ventas, n = 5) {
    const ventasAgrupadas = {};
    
    ventas.forEach(item => {
      // Acceder a las propiedades del producto
      const producto = item.producto;
      const key = producto.id;
      
      if (!ventasAgrupadas[key]) {
        ventasAgrupadas[key] = { 
          producto: producto, 
          cantidad: 0 
        };
      }
      ventasAgrupadas[key].cantidad += item.cantidad;
    });

    const masVendidos = Object.values(ventasAgrupadas)
      .sort((a, b) => b.cantidad - a.cantidad)
      .slice(0, n);

    console.log(chalk.green.bold(`╔════════════════════════════════╗`));
    console.log(chalk.green.bold(`║     MÁS VENDIDOS              ║`));
    console.log(chalk.green.bold(`╚════════════════════════════════╝`));

    if (masVendidos.length === 0) {
      console.log(chalk.yellow("No hay ventas registradas aún"));
      return;
    }

    masVendidos.forEach((item, index) => {
      const lugar = index + 1;
      const estrella = "⭐".repeat(Math.min(lugar, 3));
      console.log(chalk.white(
        `${estrella} ${item.producto.nombre.padEnd(25)} - ${item.cantidad} unidades - S/${(item.producto.precio * item.cantidad).toFixed(2)}`
      ));
    });
  }

  static resumenCarrito(carrito) {
    console.log(chalk.blue.bold(`╔════════════════════════════════╗`));
    console.log(chalk.blue.bold(`║     RESUMEN CARRITO           ║`));
    console.log(chalk.blue.bold(`╚════════════════════════════════╝`));
    
    console.log(chalk.white(`Total items: ${carrito.cantidadTotalItems()}`));
    console.log(chalk.white(`Productos distintos: ${carrito.items().length}`));
    console.log(chalk.yellow(`Subtotal: S/${carrito.subtotal().toFixed(2)}`));
    console.log(chalk.cyan(`Total: S/${carrito.total().toFixed(2)}`));
  }

  // Método adicional para debug
  static debugVentas(ventas) {
    console.log(chalk.red.bold("=== DEBUG VENTAS ==="));
    console.log(`Total de items en ventas: ${ventas.length}`);
    ventas.forEach((item, index) => {
      console.log(`${index + 1}. ${item.producto.nombre} - Cantidad: ${item.cantidad}`);
    });
  }
}