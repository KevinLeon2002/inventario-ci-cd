const {
  crearProducto,
  listarProductos,
  buscarProductoPorId,
  buscarProductoPorSku,
  limpiarInventario,
  validarProducto,
  normalizarDatos,
  existeSku
} = require('./inventoryService');

describe('inventoryService - Refactorizado', () => {
  beforeEach(() => {
    limpiarInventario();
  });

  describe('validarProducto', () => {
    test('debe lanzar error si falta SKU', () => {
      expect(() => validarProducto({ nombre: 'Producto' }))
        .toThrow('SKU y nombre son obligatorios');
    });

    test('debe lanzar error si falta nombre', () => {
      expect(() => validarProducto({ sku: 'A-001' }))
        .toThrow('SKU y nombre son obligatorios');
    });

    test('debe lanzar error si SKU está vacío', () => {
      expect(() => validarProducto({ sku: '  ', nombre: 'Producto' }))
        .toThrow('SKU no puede estar vacío');
    });

    test('debe lanzar error si nombre está vacío', () => {
      expect(() => validarProducto({ sku: 'A-001', nombre: '  ' }))
        .toThrow('Nombre no puede estar vacío');
    });

    test('no debe lanzar error con datos válidos', () => {
      expect(() => validarProducto({ sku: 'A-001', nombre: 'Cable HDMI' }))
        .not.toThrow();
    });
  });

  describe('normalizarDatos', () => {
    test('debe normalizar SKU a mayúsculas', () => {
      const resultado = normalizarDatos({ sku: 'a-001', nombre: 'Producto' });
      expect(resultado.sku).toBe('A-001');
    });

    test('debe eliminar espacios en blanco', () => {
      const resultado = normalizarDatos({ sku: '  A-001  ', nombre: '  Cable  ' });
      expect(resultado.sku).toBe('A-001');
      expect(resultado.nombre).toBe('Cable');
    });

    test('debe asignar stock 0 si no se proporciona', () => {
      const resultado = normalizarDatos({ sku: 'A-001', nombre: 'Producto' });
      expect(resultado.stock).toBe(0);
    });

    test('debe convertir stock a número', () => {
      const resultado = normalizarDatos({ sku: 'A-001', nombre: 'Producto', stock: '10' });
      expect(resultado.stock).toBe(10);
    });
  });

  describe('crearProducto', () => {
    test('debe crear un producto válido', () => {
      const producto = crearProducto({ sku: 'A-001', nombre: 'Cable HDMI' });
      
      expect(producto.id).toBe(1);
      expect(producto.sku).toBe('A-001');
      expect(producto.nombre).toBe('Cable HDMI');
      expect(producto.stock).toBe(0);
    });

    test('debe incrementar IDs consecutivamente', () => {
      const p1 = crearProducto({ sku: 'A-001', nombre: 'Producto 1' });
      const p2 = crearProducto({ sku: 'A-002', nombre: 'Producto 2' });
      
      expect(p1.id).toBe(1);
      expect(p2.id).toBe(2);
    });

    test('debe lanzar error si SKU ya existe', () => {
      crearProducto({ sku: 'A-001', nombre: 'Producto 1' });
      
      expect(() => crearProducto({ sku: 'A-001', nombre: 'Producto 2' }))
        .toThrow('El SKU A-001 ya existe');
    });

    test('debe detectar SKU duplicado independiente de mayúsculas', () => {
      crearProducto({ sku: 'a-001', nombre: 'Producto 1' });
      
      expect(() => crearProducto({ sku: 'A-001', nombre: 'Producto 2' }))
        .toThrow('El SKU A-001 ya existe');
    });
  });

  describe('buscarProductoPorId', () => {
    test('debe encontrar un producto por ID', () => {
      const creado = crearProducto({ sku: 'A-001', nombre: 'Cable HDMI' });
      const encontrado = buscarProductoPorId(creado.id);
      
      expect(encontrado).toEqual(creado);
    });

    test('debe retornar null si no existe el ID', () => {
      const encontrado = buscarProductoPorId(999);
      expect(encontrado).toBeNull();
    });
  });

  describe('buscarProductoPorSku', () => {
    test('debe encontrar un producto por SKU', () => {
      crearProducto({ sku: 'A-001', nombre: 'Cable HDMI' });
      const encontrado = buscarProductoPorSku('A-001');
      
      expect(encontrado).not.toBeNull();
      expect(encontrado.sku).toBe('A-001');
    });

    test('debe buscar independiente de mayúsculas', () => {
      crearProducto({ sku: 'A-001', nombre: 'Cable HDMI' });
      const encontrado = buscarProductoPorSku('a-001');
      
      expect(encontrado).not.toBeNull();
      expect(encontrado.sku).toBe('A-001');
    });

    test('debe retornar null si no existe el SKU', () => {
      const encontrado = buscarProductoPorSku('Z-999');
      expect(encontrado).toBeNull();
    });
  });

  describe('listarProductos', () => {
    test('debe retornar array vacío inicialmente', () => {
      const productos = listarProductos();
      expect(productos).toEqual([]);
    });

    test('debe retornar todos los productos creados', () => {
      crearProducto({ sku: 'A-001', nombre: 'Producto 1' });
      crearProducto({ sku: 'A-002', nombre: 'Producto 2' });
      
      const productos = listarProductos();
      expect(productos).toHaveLength(2);
    });

    test('debe retornar una copia del array', () => {
      crearProducto({ sku: 'A-001', nombre: 'Producto 1' });
      const productos1 = listarProductos();
      const productos2 = listarProductos();
      
      expect(productos1).not.toBe(productos2);
      expect(productos1).toEqual(productos2);
    });
  });
});