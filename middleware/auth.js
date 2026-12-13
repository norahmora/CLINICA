const createError = require('http-errors');

// Middleware de protección: si no hay sesión iniciada, redirige al login
function estaLogueado(req, res, next) {
  if (!req.session.usuario) {
    return res.redirect('/login');
  }
  next();
}

// Middleware de rol: solo deja pasar a los voluntarios
function esVoluntario(req, res, next) {
  if (req.session.usuario.role !== 'voluntario') {
    return next(createError(403, 'Solo un voluntario puede hacer esto'));
  }
  next();
}

// Middleware de rol: solo deja pasar a los administradores
function esAdmin(req, res, next) {
  if (req.session.usuario.role !== 'admin') {
    return next(createError(403, 'Solo un administrador puede hacer esto'));
  }
  next();
}

module.exports = { estaLogueado, esVoluntario, esAdmin };
