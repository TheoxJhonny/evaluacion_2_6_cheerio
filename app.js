const express = require('express');
const librosRoutes = require('./src/routes/libros.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    exito: true,
    mensaje: 'API Biblioteca IP Santo Tomás funcionando correctamente',
    endpoints: [
      'GET /api/libros',
      'GET /api/libros/disponibles',
      'GET /api/libros/categoria/:categoria',
      'GET /api/categorias'
    ]
  });
});

app.use('/api', librosRoutes);

app.use((req, res) => {
  res.status(404).json({
    exito: false,
    mensaje: 'Ruta no encontrada. Revisa la URL solicitada.'
  });
});

app.use((error, req, res, next) => {
  console.error('Error no controlado:', error.message);
  res.status(500).json({
    exito: false,
    mensaje: 'Error interno del servidor.'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
