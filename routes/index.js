var express = require('express');
var router = express.Router();
var createError = require('http-errors');
const datos = require('../data/data');
const { estaLogueado, esVoluntario, esAdmin } = require('../middleware/auth');

/* Prepara los datos de la página de inicio (se usa en GET / y al volver con errores del alta) */
function datosInicio(req) {
  let animales = datos.obtenerAnimales();
  const especie = req.query.especie;
  if (especie) {
    animales = animales.filter((a) => a.especie === especie);
  }
  const busqueda = req.query.q;
  if (busqueda) {
    const texto = busqueda.toLowerCase();
    animales = animales.filter((a) => a.nombre.toLowerCase().includes(texto) || a.especie.toLowerCase().includes(texto));
  }
  const noAdoptados = animales.filter((a) => !a.adoptado);
  const adoptados = animales.filter((a) => a.adoptado);
  const total = animales.length;
  const tamanos = datos.obtenerDistintos('tamano');
  const sexos = datos.obtenerDistintos('sexo');
  return { noAdoptados, adoptados, total, tamanos, sexos, errores: [], valores: {} };
}

/* GET / — HU1: listado (no adoptados y adoptados). HU3: filtro ?especie=. HU4: búsqueda ?q= por nombre o especie */
router.get('/', function(req, res, next) {
  res.render('index', datosInicio(req));
});

/* Valida los datos del formulario de alta. Devuelve una lista de mensajes de error (vacía si todo está bien) */
function validarAnimal(d) {
  const errores = [];
  if (!d.nombre || !d.nombre.trim()) errores.push('El nombre es obligatorio');
  if (!d.raza || !d.raza.trim()) errores.push('La raza es obligatoria');
  if (!d.especie) errores.push('Elige una especie');
  if (!d.sexo) errores.push('Elige el sexo');
  if (!d.tamano) errores.push('Elige un tamaño');
  if (!(Number(d.edadMeses) > 0)) errores.push('La edad debe ser un número mayor que 0');
  if (!(Number(d.peso) > 0)) errores.push('El peso debe ser un número mayor que 0');
  if (!d.fechaIngreso || new Date(d.fechaIngreso) > new Date()) errores.push('Pon una fecha que no sea futura');
  return errores;
}

/* POST /animales/nuevo — HU10: el administrador da de alta un animal */
router.post('/animales/nuevo', estaLogueado, esAdmin, function(req, res, next) {
  const errores = validarAnimal(req.body);
  if (errores.length > 0) {
    return res.render('index', { ...datosInicio(req), errores, valores: req.body });
  }
  // Vacunas: el texto "Rabia, Moquillo" se convierte en la lista ['Rabia', 'Moquillo']
  const vacunas = [];
  const textoVacunas = req.body.vacunas || '';
  textoVacunas.split(',').forEach((vacuna) => {
    const limpia = vacuna.trim();
    if (limpia !== '') {
      vacunas.push(limpia);
    }
  });
  const animal = datos.crearAnimal({ ...req.body, vacunas });
  res.redirect('/animal/' + animal.id);
});

/* GET /veteranos — HU5: animales que llevan más de 1 año sin adoptar */
router.get('/veteranos', function(req, res, next) {
  const haceUnAnio = new Date();
  haceUnAnio.setFullYear(haceUnAnio.getFullYear() - 1);
  const veteranos = datos.obtenerAnimales().filter((a) => !a.adoptado && new Date(a.fechaIngreso) < haceUnAnio);
  res.render('veteranos', { veteranos });
});

/* GET /animal/:id — HU2: ver el detalle de un animal */
router.get('/animal/:id', function(req, res, next) {
  const animal = datos.obtenerAnimalPorId(req.params.id);
  if (!animal) {
    return next(createError(404, 'No existe ningún animal con ese id'));
  }
  res.render('animal', { animal });
});

/* POST /animal/:id/adoptado — HU9: un voluntario marca o desmarca un animal como adoptado */
router.post('/animal/:id/adoptado', estaLogueado, esVoluntario, function(req, res, next) {
  const animal = datos.actualizarAnimal(req.params.id, { adoptado: req.body.adoptado === 'on' });
  if (!animal) {
    return next(createError(404, 'No existe ningún animal con ese id'));
  }
  res.redirect('/animal/' + animal.id);
});

/* POST /favoritos/:id — HU6: marcar o desmarcar un animal como favorito (se guarda en una cookie) */
router.post('/favoritos/:id', function(req, res, next) {
  const id = Number(req.params.id);
  if (!datos.obtenerAnimalPorId(id)) {
    return next(createError(404, 'No existe ningún animal con ese id'));
  }
  let favoritos = req.cookies.favoritos || [];
  if (favoritos.includes(id)) {
    favoritos = favoritos.filter((f) => f !== id);
  } else {
    favoritos.push(id);
  }
  res.cookie('favoritos', favoritos);
  res.redirect('/animal/' + id);
});

/* GET /login — HU7: formulario de inicio de sesión */
router.get('/login', function(req, res, next) {
  res.render('login', { error: null });
});

/* POST /login — HU7: comprobar usuario y contraseña y guardar la sesión */
router.post('/login', function(req, res, next) {
  const usuario = datos.validateUser(req.body.user, req.body.pass);
  if (!usuario) {
    return res.render('login', { error: 'Usuario o contraseña incorrectos' });
  }
  req.session.usuario = { user: usuario.user, role: usuario.role };
  res.redirect('/perfil');
});

/* GET /perfil — HU8: ver el perfil (solo con sesión iniciada) */
router.get('/perfil', estaLogueado, function(req, res, next) {
  res.render('perfil');
});

/* POST /logout — HU8: cerrar sesión y volver al inicio */
router.post('/logout', function(req, res, next) {
  req.session.destroy(function() {
    res.redirect('/');
  });
});

module.exports = router;
