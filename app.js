import promptSync from 'prompt-sync';
import chalk from 'chalk';
import { productos } from './data/productos.js';
import { Catalogo } from './domain/Catalogo.js';
import { TiendaOnline } from './core/TiendaOnline.js';
import { Cliente } from './domain/Cliente.js';
import { TicketService } from './services/TicketService.js';
import { ReporteService } from './services/ReporteService.js';

class MenuController {
  constructor() {
    this.prompt = promptSync({ sigint: true });
    this.catalogo = new Catalogo();
    this.tienda = new TiendaOnline("Delicia Panadería", this.catalogo);
    this.cliente = null;
    this.inicializarDatos();
  }

  inicializarDatos() {
    productos.forEach(producto => this.tienda.agregarProducto(producto));
    this.cliente = new Cliente("Cliente General");
  }

  mostrarMenu() {
    console.log(chalk.magenta.bold("╔════════════════════════════════╗"));
    console.log(chalk.magenta.bold("║    PANADERÍA DELICIA          ║"));
    console.log(chalk.magenta.bold("╚════════════════════════════════╝"));
    console.log(chalk.cyan("1. 🛒 Registrar venta"));
    console.log(chalk.cyan("2. 📋 Listar productos"));
    console.log(chalk.cyan("3. 🔍 Buscar producto"));
    console.log(chalk.cyan("4. 🛍️  Ver carrito"));
    console.log(chalk.cyan("5. 🧮 Calcular total"));
    console.log(chalk.cyan("6. 🎫 Generar ticket"));
    console.log(chalk.cyan("7. 📊 Reportes"));
    console.log(chalk.cyan("8. 🚪 Salir"));
    console.log(chalk.white("━".repeat(35)));
  }

  async ejecutar() {
    let salir = false;
    
    while (!salir) {
      console.clear();
      this.mostrarMenu();
      
      const opcion = this.prompt(chalk.yellow("Seleccione una opción: "));
      
      try {
        switch (opcion) {
          case '1':
            await this.registrarVenta();
            break;
          case '2':
            this.listarProductos();
            break;
          case '3':
            this.buscarProducto();
            break;
          case '4':
            this.verCarrito();
            break;
          case '5':
            this.calcularTotal();
            break;
          case '6':
            this.generarTicket();
            break;
          case '7':
            this.mostrarReportes();
            break;
          case '8':
            salir = true;
            console.log(chalk.green("¡Hasta pronto! 👋"));
            break;
          default:
            console.log(chalk.red("Opción no válida, por favor intente nuevamente."));
        }
      } catch (error) {
        console.log(chalk.red(`Error: ${error.message}`));
      }
      
      if (!salir && opcion !== '1') {
        this.prompt(chalk.gray("Presione Enter para continuar..."));
      }
    }
  }

  async registrarVenta() {
    let continuar = true;
    
    while (continuar) {
      console.clear();
      console.log(chalk.blue.bold("REGISTRAR VENTA"));
      this.listarProductos();
      
      const idStr = this.prompt(chalk.yellow("ID del producto (0 para terminar): "));
      const id = parseInt(idStr);
      
      if (id === 0) {
        continuar = false;
        continue;
      }
      
      if (isNaN(id)) {
        console.log(chalk.red("ID debe ser un número"));
        continue;
      }
      
      const cantidadStr = this.prompt(chalk.yellow("Cantidad: "));
      const cantidad = parseInt(cantidadStr);
      
      if (isNaN(cantidad) || cantidad <= 0) {
        console.log(chalk.red("Cantidad debe ser un número mayor a 0"));
        continue;
      }
      
      try {
        const producto = this.tienda.agregarAlCarritoPorId(id, cantidad);
        console.log(chalk.green(`✅ Agregado: ${producto.nombre} x${cantidad}`));
      } catch (error) {
        console.log(chalk.red(`❌ ${error.message}`));
      }
      
      const respuesta = this.prompt(chalk.yellow("¿Agregar otro producto? (s/n): "));
      continuar = respuesta.toLowerCase() === 's';
    }
  }

  listarProductos() {
    const productos = this.tienda.catalogo.listar();
    
    console.log(chalk.blue.bold("╔══════════════════════════════════════════════════════╗"));
    console.log(chalk.blue.bold("║                    CATÁLOGO                         ║"));
    console.log(chalk.blue.bold("╚══════════════════════════════════════════════════════╝"));
    console.log(chalk.white.bold(`${"ID".padEnd(4)} ${"Producto".padEnd(25)} ${"Categoría".padEnd(12)} ${"Precio"}`));
    console.log(chalk.white("━".repeat(55)));
    
    productos.forEach(producto => {
      console.log(chalk.white(
        `${producto.id.toString().padEnd(4)} ${producto.nombre.padEnd(25)} ${producto.categoria.padEnd(12)} ${producto.precioFormateado()}`
      ));
    });
  }

  buscarProducto() {
    const nombre = this.prompt(chalk.yellow("Nombre del producto a buscar: "));
    
    if (!nombre.trim()) {
      console.log(chalk.red("Debe ingresar un nombre para buscar"));
      return;
    }
    
    const resultados = this.tienda.catalogo.buscarPorNombre(nombre);
    
    if (resultados.length === 0) {
      console.log(chalk.red("❌ Producto no encontrado"));
      return;
    }
    
    console.log(chalk.green.bold(`✅ Encontrados ${resultados.length} producto(s):`));
    resultados.forEach(producto => {
      console.log(chalk.white(`- ${producto.nombre} | ${producto.categoria} | ${producto.precioFormateado()}`));
    });
  }

  verCarrito() {
    const items = this.tienda.carrito.items();
    
    if (items.length === 0) {
      console.log(chalk.yellow("🛒 El carrito está vacío"));
      return;
    }
    
    console.log(chalk.blue.bold("╔══════════════════════════════════════════════╗"));
    console.log(chalk.blue.bold("║                 CARRITO                     ║"));
    console.log(chalk.blue.bold("╚══════════════════════════════════════════════╝"));
    console.log(chalk.white.bold(`${"Producto".padEnd(25)} ${"Cant.".padEnd(6)} ${"Precio".padEnd(8)} ${"Subtotal"}`));
    console.log(chalk.white("━".repeat(50)));
    
    items.forEach(item => {
      console.log(chalk.white(
        `${item.producto.nombre.padEnd(25)} ${item.cantidad.toString().padEnd(6)} ${item.producto.precioFormateado().padEnd(8)} S/${item.subtotal().toFixed(2)}`
      ));
    });
    
    console.log(chalk.white("━".repeat(50)));
    console.log(chalk.yellow.bold(`Total items: ${this.tienda.carrito.cantidadTotalItems()}`));
    console.log(chalk.cyan.bold(`Subtotal: S/${this.tienda.carrito.subtotal().toFixed(2)}`));
  }

  calcularTotal() {
    const items = this.tienda.carrito.items();
    
    if (items.length === 0) {
      console.log(chalk.red("El carrito está vacío"));
      return;
    }
    
    const subtotal = this.tienda.carrito.subtotal();
    const descuento = this.tienda.carrito.descuentoEscalonado();
    const igv = this.tienda.carrito.igv();
    const total = this.tienda.carrito.total();
    
    console.log(chalk.blue.bold("╔════════════════════════════════╗"));
    console.log(chalk.blue.bold("║        CÁLCULO TOTAL          ║"));
    console.log(chalk.blue.bold("╚════════════════════════════════╝"));
    
    console.log(chalk.white(`Subtotal: S/${subtotal.toFixed(2)}`));
    console.log(chalk.green(`Descuento: S/${descuento.toFixed(2)}`));
    console.log(chalk.blue(`IGV (18%): S/${igv.toFixed(2)}`));
    console.log(chalk.yellow.bold(`TOTAL: S/${total.toFixed(2)}`));
    
    if (this.tienda.calcularEnvio) {
      const envio = this.tienda.calcularEnvio(subtotal);
      console.log(chalk.magenta(`Envío: S/${envio.toFixed(2)}`));
      console.log(chalk.cyan.bold(`TOTAL + ENVÍO: S/${(total + envio).toFixed(2)}`));
    }
  }

  generarTicket() {
    TicketService.renderTicket(this.tienda, this.cliente, true);
  }



  mostrarReportes() {
  console.clear();
  console.log(chalk.magenta.bold("╔════════════════════════════════╗"));
  console.log(chalk.magenta.bold("║           REPORTES            ║"));
  console.log(chalk.magenta.bold("╚════════════════════════════════╝"));
  
  ReporteService.topMasCaros(this.tienda.catalogo);
  console.log("");
  ReporteService.masVendidos(this.tienda.ventas);
  console.log("");
  ReporteService.resumenCarrito(this.tienda.carrito);
  
}

}

// Iniciar aplicación
const app = new MenuController();
app.ejecutar().catch(console.error);