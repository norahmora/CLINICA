var express = require('express');
var router = express.Router();
var createError = require('http-errors');
const datos = require('../data/data');

/* GET / — HU1: listado de animales, primero los no adoptados y luego los adoptados */
router.get('/', function(req, res, next) {
  const animales = datos.obtenerAnimales();
  const noAdoptados = animales.filter((a) => !a.adoptado);
  const adoptados = animales.filter((a) => a.adoptado);
  res.render('index', { noAdoptados, adoptados });
});

/* GET /animal/:id — HU2: ver el detalle de un animal */
router.get('/animal/:id', function(req, res, next) {
  const animal = datos.obtenerAnimalPorId(req.params.id);
  if (!animal) {
    return next(createError(404, 'No existe ningún animal con ese id'));
  }
  res.render('animal', { animal });
});

module.exports = router;
