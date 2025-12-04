const express = require('express');
const cors = require('cors');
const { crearProducto, listarProductos } = require('./inventoryService');
const { getVersionInfo, getHealthStatus } = require('./versionService');

const app = express();

app.use(cors());
app.use(express.json());

// Listar productos
app.get('/api/productos', (req, res) => {
  const items = listarProductos();
  res.json({ data: items });
});

// Crear producto
app.post('/api/productos', (req, res) => {
  try {
    const nuevo = crearProducto(req.body);
    res.status(201).json({ data: nuevo });
  } catch (err) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: err.message
    });
  }
});

// Ruta de versión
app.get('/api/version', (req, res) => {
  const versionInfo = getVersionInfo();
  res.json({ data: versionInfo });
});

// Ruta de health check
app.get('/api/health', (req, res) => {
  const healthStatus = getHealthStatus();
  res.json({ data: healthStatus });
});

module.exports = app;