function limpiarTexto(texto) {
  return texto.replace(/\s+/g, ' ').trim();
}

function quitarEtiqueta(texto, etiqueta) {
  return limpiarTexto(texto).replace(etiqueta, '').trim();
}

function normalizarCategoria(categoria) {
  return categoria.toLowerCase().trim();
}

module.exports = {
  limpiarTexto,
  quitarEtiqueta,
  normalizarCategoria
};
