/**
 * Servicio de información de versión
 */

function getVersionInfo() {
  return {
    version: '1.0.0',
    name: 'API Inventario',
    description: 'Sistema de gestión de inventario con CI/CD',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString()
  };
}

function getHealthStatus() {
  return {
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  };
}

module.exports = {
  getVersionInfo,
  getHealthStatus
};