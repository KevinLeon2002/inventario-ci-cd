const { getVersionInfo, getHealthStatus } = require('./versionService');

describe('versionService', () => {
  describe('getVersionInfo', () => {
    test('debe retornar información de versión completa', () => {
      const info = getVersionInfo();
      
      expect(info).toHaveProperty('version');
      expect(info).toHaveProperty('name');
      expect(info).toHaveProperty('description');
      expect(info).toHaveProperty('environment');
      expect(info).toHaveProperty('timestamp');
    });

    test('la versión debe ser un string con formato semántico', () => {
      const info = getVersionInfo();
      
      expect(typeof info.version).toBe('string');
      expect(info.version).toMatch(/^\d+\.\d+\.\d+$/);
    });

    test('el timestamp debe ser una fecha válida ISO', () => {
      const info = getVersionInfo();
      
      expect(new Date(info.timestamp).toString()).not.toBe('Invalid Date');
    });

    test('el nombre debe ser "API Inventario"', () => {
      const info = getVersionInfo();
      
      expect(info.name).toBe('API Inventario');
    });
  });

  describe('getHealthStatus', () => {
    test('debe retornar status OK', () => {
      const health = getHealthStatus();
      
      expect(health.status).toBe('OK');
    });

    test('debe retornar uptime mayor o igual a 0', () => {
      const health = getHealthStatus();
      
      expect(health.uptime).toBeGreaterThanOrEqual(0);
    });

    test('debe retornar timestamp válido', () => {
      const health = getHealthStatus();
      
      expect(health).toHaveProperty('timestamp');
      expect(new Date(health.timestamp).toString()).not.toBe('Invalid Date');
    });
  });
});