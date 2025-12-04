const request = require('supertest');
const app = require('./app');

describe('Rutas de versión y salud', () => {
  describe('GET /api/version', () => {
    test('debe retornar información de versión con código 200', async () => {
      const response = await request(app).get('/api/version');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('data');
    });

    test('debe retornar todas las propiedades requeridas', async () => {
      const response = await request(app).get('/api/version');
      
      expect(response.body.data).toHaveProperty('version');
      expect(response.body.data).toHaveProperty('name');
      expect(response.body.data).toHaveProperty('description');
      expect(response.body.data).toHaveProperty('environment');
      expect(response.body.data).toHaveProperty('timestamp');
    });

    test('el content-type debe ser application/json', async () => {
      const response = await request(app).get('/api/version');
      
      expect(response.headers['content-type']).toMatch(/json/);
    });
  });

  describe('GET /api/health', () => {
    test('debe retornar status OK con código 200', async () => {
      const response = await request(app).get('/api/health');
      
      expect(response.status).toBe(200);
      expect(response.body.data.status).toBe('OK');
    });

    test('debe incluir uptime y timestamp', async () => {
      const response = await request(app).get('/api/health');
      
      expect(response.body.data).toHaveProperty('uptime');
      expect(response.body.data).toHaveProperty('timestamp');
      expect(typeof response.body.data.uptime).toBe('number');
    });
  });
});