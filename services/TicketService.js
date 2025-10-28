import chalk from 'chalk';

export class TicketService {
  static renderTicket(tienda, cliente, esOnline = false) {
    const items = tienda.carrito.items();
    if (items.length === 0) {
      console.log(chalk.red("╔════════════════════════════════╗"));
      console.log(chalk.red("║        CARRITO VACÍO          ║"));
      console.log(chalk.red("╚════════════════════════════════╝"));
      return;
    }

    console.log(chalk.cyan.bold("╔══════════════════════════════════════════════╗"));
    console.log(chalk.cyan.bold("║           RESUMEN DE COMPRA                 ║"));
    console.log(chalk.cyan.bold("║           PANADERÍA DELICIA                 ║"));
    console.log(chalk.cyan.bold("╚══════════════════════════════════════════════╝"));
    
    if (cliente) {
      console.log(chalk.white(`Cliente: ${cliente.nombre}`));
    }
    
    console.log(chalk.white("━".repeat(50)));
    console.log(chalk.white.bold(`${"Producto".padEnd(25)} ${"Cant.".padEnd(6)} ${"Precio".padEnd(8)} ${"Subtotal"}`));
    console.log(chalk.white("━".repeat(50)));

    items.forEach(item => {
      console.log(chalk.white(
        `${item.producto.nombre.padEnd(25)} ${item.cantidad.toString().padEnd(6)} ${item.producto.precioFormateado().padEnd(8)} S/${item.subtotal().toFixed(2)}`
      ));
    });

    console.log(chalk.white("━".repeat(50)));
    
    const subtotal = tienda.carrito.subtotal();
    const descuento = tienda.carrito.descuentoEscalonado();
    const igv = tienda.carrito.igv();
    
    console.log(chalk.yellow(`Subtotal: S/${subtotal.toFixed(2)}`));
    console.log(chalk.green(`Descuento: S/${descuento.toFixed(2)}`));
    console.log(chalk.blue(`IGV (18%): S/${igv.toFixed(2)}`));
    
    if (esOnline && tienda.calcularEnvio) {
      const envio = tienda.calcularEnvio(subtotal);
      console.log(chalk.magenta(`Envío: S/${envio.toFixed(2)}`));
      console.log(chalk.cyan.bold(`TOTAL FINAL: S/${(subtotal - descuento + igv + envio).toFixed(2)}`));
    } else {
      console.log(chalk.cyan.bold(`TOTAL FINAL: S/${tienda.carrito.total().toFixed(2)}`));
    }
    
    console.log(chalk.green.bold("¡Gracias por su compra!"));
  }
}