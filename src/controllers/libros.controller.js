const catalogoService = require('../services/catalogo.service');

function responderError(res, error) {
  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    exito: false,
    mensaje: error.message || 'Ocurrió un error al procesar la solicitud.'
  });
}

function listarLibros(req, res) {
  try {
    const libros = catalogoService.obtenerLibros();

    res.status(200).json({
      exito: true,
      total: libros.length,
      datos: libros
    });
  } catch (error) {
    responderError(res, error);
  }
}

function listarLibrosDisponibles(req, res) {
  try {
    const libros = catalogoService.obtenerLibrosDisponibles();

    res.status(200).json({
      exito: true,
      total: libros.length,
      datos: libros
    });
  } catch (error) {
    responderError(res, error);
  }
}

function listarLibrosPorCategoria(req, res) {
  try {
    const { categoria } = req.params;
    const libros = catalogoService.obtenerLibrosPorCategoria(categoria);

    res.status(200).json({
      exito: true,
      categoria: categoria.toLowerCase().trim(),
      total: libros.length,
      datos: libros
    });
  } catch (error) {
    responderError(res, error);
  }
}

function listarCategorias(req, res) {
  try {
    const categorias = catalogoService.obtenerCategorias();

    res.status(200).json({
      exito: true,
      total: categorias.length,
      datos: categorias
    });
  } catch (error) {
    responderError(res, error);
  }
}

module.exports = {
  listarLibros,
  listarLibrosDisponibles,
  listarLibrosPorCategoria,
  listarCategorias
};
