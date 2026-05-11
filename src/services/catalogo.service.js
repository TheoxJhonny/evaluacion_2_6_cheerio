const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');
const { limpiarTexto, quitarEtiqueta, normalizarCategoria } = require('../utils/texto.utils');

const rutaCatalogo = path.join(__dirname, '../../public/catalogo.html');

function cargarHtmlCatalogo() {
  if (!fs.existsSync(rutaCatalogo)) {
    const error = new Error('No se encontró el archivo catalogo.html en la carpeta public.');
    error.statusCode = 500;
    throw error;
  }

  const html = fs.readFileSync(rutaCatalogo, 'utf-8');

  if (!html || html.trim().length === 0) {
    const error = new Error('El archivo catalogo.html está vacío.');
    error.statusCode = 500;
    throw error;
  }

  return html;
}

function obtenerLibros() {
  const html = cargarHtmlCatalogo();
  const $ = cheerio.load(html);
  const libros = [];

  $('.libro').each((index, elemento) => {
    const libro = $(elemento);

    libros.push({
      id: Number(libro.attr('data-id')),
      categoria: normalizarCategoria(libro.attr('data-categoria') || ''),
      titulo: limpiarTexto(libro.find('.titulo').text()),
      autor: limpiarTexto(libro.find('.autor').text()),
      isbn: quitarEtiqueta(libro.find('.isbn').text(), 'ISBN:'),
      anio: Number(quitarEtiqueta(libro.find('.anio').text(), 'Año:')),
      editorial: quitarEtiqueta(libro.find('.editorial').text(), 'Editorial:'),
      estado: limpiarTexto(libro.find('.estado').text()).toLowerCase(),
      ubicacion: limpiarTexto(libro.find('.ubicacion').text())
    });
  });

  if (libros.length === 0) {
    const error = new Error('No se encontraron libros en el HTML usando el selector .libro.');
    error.statusCode = 404;
    throw error;
  }

  return libros;
}

function obtenerLibrosDisponibles() {
  return obtenerLibros().filter((libro) => libro.estado === 'disponible');
}

function obtenerLibrosPorCategoria(categoria) {
  const categoriaNormalizada = normalizarCategoria(categoria || '');

  if (!categoriaNormalizada) {
    const error = new Error('Debe ingresar una categoría válida.');
    error.statusCode = 400;
    throw error;
  }

  const librosFiltrados = obtenerLibros().filter(
    (libro) => libro.categoria === categoriaNormalizada
  );

  if (librosFiltrados.length === 0) {
    const error = new Error(`No se encontraron libros para la categoría: "${categoriaNormalizada}".`);
    error.statusCode = 404;
    throw error;
  }

  return librosFiltrados;
}

function obtenerCategorias() {
  const libros = obtenerLibros();
  return [...new Set(libros.map((libro) => libro.categoria))];
}

module.exports = {
  obtenerLibros,
  obtenerLibrosDisponibles,
  obtenerLibrosPorCategoria,
  obtenerCategorias
};
