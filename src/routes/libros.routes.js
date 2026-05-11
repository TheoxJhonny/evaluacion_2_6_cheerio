const express = require('express');
const librosController = require('../controllers/libros.controller');

const router = express.Router();

router.get('/libros', librosController.listarLibros);
router.get('/libros/disponibles', librosController.listarLibrosDisponibles);
router.get('/libros/categoria/:categoria', librosController.listarLibrosPorCategoria);
router.get('/categorias', librosController.listarCategorias);

module.exports = router;
