export class Catalogo {
  #productos = new Map();

  agregar(producto) {
    this.#productos.set(producto.id, producto);
  }

  listar() {
    return Array.from(this.#productos.values());
  }

  buscarPorId(id) {
    return this.#productos.get(id);
  }

  buscarPorNombre(nombre) {
    const busqueda = nombre.toLowerCase();
    return this.listar().filter(producto => 
      producto.nombre.toLowerCase().includes(busqueda)
    );
  }

  topMasCaros(n = 3) {
    return this.listar()
      .sort((a, b) => b.precio - a.precio)
      .slice(0, n);
  }
}