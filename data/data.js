// Acceso a los datos de los animales del refugio (data/animales.json)
// ESTE ARCHIVO TE LO DA EL PROFESOR. No lo modifiques.

const fs = require('fs');
const path = require('path');

const rutaArchivo = path.join(__dirname, 'animales.json');

// Usuarios de la aplicación
const USUARIOS = [
  { user: 'admin', pass: 'admin', role: 'admin' },
  { user: 'voluntario', pass: '1234', role: 'voluntario' },
];

// Devuelve el usuario si las credenciales son correctas (o undefined)
function validateUser(user, pass) {
  return USUARIOS.find((u) => u.user === user && u.pass === pass);
}

// Lee el JSON y devuelve el array de animales
function leerAnimales() {
  const contenido = fs.readFileSync(rutaArchivo, 'utf-8');
  return JSON.parse(contenido);
}

// Sobrescribe el JSON con el array que se le pase
function guardarAnimales(animales) {
  fs.writeFileSync(rutaArchivo, JSON.stringify(animales, null, 2));
}

// Todos los animales, en el orden del JSON
function obtenerAnimales() {
  return leerAnimales();
}

// Un animal por id (o undefined si no existe)
function obtenerAnimalPorId(id) {
  return leerAnimales().find((a) => a.id === Number(id));
}

// Crea un animal nuevo y lo devuelve
function crearAnimal(datos) {
  const animales = leerAnimales();
  const id = animales.length ? Math.max(...animales.map((a) => a.id)) + 1 : 1;

  const animal = {
    id,
    nombre: datos.nombre,
    especie: datos.especie,
    raza: datos.raza,
    sexo: datos.sexo,
    edadMeses: Number(datos.edadMeses),
    peso: Number(datos.peso),
    tamano: datos.tamano,
    fechaIngreso: datos.fechaIngreso,
    adoptado: false,
    vacunas: datos.vacunas || [],
    historia: datos.historia || '',
    imagen: datos.imagen || `https://picsum.photos/seed/animal${id}/500/400`
  };

  animales.push(animal);
  guardarAnimales(animales);
  return animal;
}

// Borra un animal por id
function borrarAnimal(id) {
  const animales = leerAnimales().filter((a) => a.id !== Number(id));
  guardarAnimales(animales);
}

// Actualiza los campos indicados de un animal y lo devuelve (o undefined si no existe)
function actualizarAnimal(id, datos) {
  const animales = leerAnimales();
  const i = animales.findIndex((a) => a.id === Number(id));
  if (i === -1) return undefined;
  animales[i] = { ...animales[i], ...datos, id: animales[i].id };
  guardarAnimales(animales);
  return animales[i];
}

// Valores distintos de un campo, sin repetir (por ejemplo: obtenerDistintos('especie'))
function obtenerDistintos(campo) {
  return [...new Set(leerAnimales().map((a) => a[campo]))];
}

module.exports = {
  obtenerAnimales,
  obtenerAnimalPorId,
  obtenerDistintos,
  crearAnimal,
  actualizarAnimal,
  borrarAnimal,
  validateUser
};
