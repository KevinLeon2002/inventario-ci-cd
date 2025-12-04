const productos = [];
let ultimoId = 0;

/**
 * Valida que los datos del producto sean correctos
 * @param {Object} data - Datos del producto
 * @throws {Error} Si faltan campos obligatorios
 */
function validarProducto(data) {
  if (!data.sku || !data.nombre) {
    throw new Error('SKU y nombre son obligatorios');
  }
  
  if (data.sku.trim() === '') {
    throw new Error('SKU no puede estar vacío');
  }
  
  if (data.nombre.trim() === '') {
    throw new Error('Nombre no puede estar vacío');
  }
}

/**
 * Normaliza los datos del producto
 * @param {Object} data - Datos del producto
 * @returns {Object} Datos normalizados
 */
function normalizarDatos(data) {
  return {
    sku: String(data.sku).trim().toUpperCase(),
    nombre: String(data.nombre).trim(),
    stock: Number(data.stock ?? 0)
  };
}

/**
 * Verifica si un SKU ya existe en el inventario
 * @param {string} sku - SKU a verificar
 * @returns {boolean} True si existe, false si no
 */
function existeSku(sku) {
  return productos.some(p => p.sku === sku);
}

/**
 * Genera un nuevo ID único para el producto
 * @returns {number} Nuevo ID
 */
function generarNuevoId() {
  return ++ultimoId;
}

/**
 * Crea un nuevo producto en el inventario
 * @param {Object} data - Datos del producto
 * @returns {Object} Producto creado
 * @throws {Error} Si los datos son inválidos o el SKU ya existe
 */
function crearProducto(data) {
  validarProducto(data);
  
  const datosNormalizados = normalizarDatos(data);
  
  if (existeSku(datosNormalizados.sku)) {
    throw new Error(`El SKU ${datosNormalizados.sku} ya existe`);
  }
  
  const nuevo = {
    id: generarNuevoId(),
    ...datosNormalizados
  };
  
  productos.push(nuevo);
  return nuevo;
}

/**
 * Lista todos los productos del inventario
 * @returns {Array} Copia del array de productos
 */
function listarProductos() {
  return [...productos];
}

/**
 * Busca un producto por su ID
 * @param {number} id - ID del producto
 * @returns {Object|null} Producto encontrado o null
 */
function buscarProductoPorId(id) {
  return productos.find(p => p.id === id) || null;
}

/**
 * Busca un producto por su SKU
 * @param {string} sku - SKU del producto
 * @returns {Object|null} Producto encontrado o null
 */
function buscarProductoPorSku(sku) {
  const skuNormalizado = String(sku).trim().toUpperCase();
  return productos.find(p => p.sku === skuNormalizado) || null;
}

/**
 * Limpia el inventario (útil para pruebas)
 */
function limpiarInventario() {
  productos.length = 0;
  ultimoId = 0;
}

module.exports = {
  crearProducto,
  listarProductos,
  buscarProductoPorId,
  buscarProductoPorSku,
  limpiarInventario,
  // Exportar funciones auxiliares para testing
  validarProducto,
  normalizarDatos,
  existeSku
};