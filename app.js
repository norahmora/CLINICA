var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const session = require('express-session');

var indexRouter = require('./routes/index');
const datos = require('./data/data');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// Sesiones: guardan el usuario que ha iniciado sesión
app.use(session({
  secret: 'refugio-secreto',
  resave: false,
  saveUninitialized: false
}));
app.use(express.static(path.join(__dirname, 'public')));

// Especies, especie elegida, favoritos (cookie) y usuario de la sesión, disponibles en todas las vistas
app.use(function(req, res, next) {
  res.locals.especies = datos.obtenerDistintos('especie');
  res.locals.especieElegida = req.query.especie;
  res.locals.favoritos = req.cookies.favoritos || [];
  res.locals.usuario = req.session.usuario;
  next();
});

app.use('/', indexRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
