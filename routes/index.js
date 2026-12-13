var express = require('express');
var router = express.Router();
const datos = require('../data/data');

/* GET / — HU1: listado de animales en tarjetas */
router.get('/', function(req, res, next) {
  const animales = datos.obtenerAnimales();
  res.render('index', { animales });
});

module.exports = router;
