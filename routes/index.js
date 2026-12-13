var express = require('express');
var router = express.Router();
const datos = require('../data/data');

/* GET / — HU1: listado de animales, primero los no adoptados y luego los adoptados */
router.get('/', function(req, res, next) {
  const animales = datos.obtenerAnimales();
  const noAdoptados = animales.filter((a) => !a.adoptado);
  const adoptados = animales.filter((a) => a.adoptado);
  res.render('index', { noAdoptados, adoptados });
});

module.exports = router;
