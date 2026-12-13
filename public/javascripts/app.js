// JavaScript del navegador — Refugio de Animales

// Detalle: abrir y cerrar la foto en grande
const modalFoto = document.querySelector('#modal-foto');

document.querySelector('#ver-foto')?.addEventListener('click', () => {
  modalFoto.showModal();
});

document.querySelector('#cerrar-foto')?.addEventListener('click', () => {
  modalFoto.close();
});

// Inicio: filtro por tamaño y ocultar adoptados sin recargar la página
const filtroTamano = document.querySelector('#filtro-tamano');
const ocultarAdoptados = document.querySelector('#ocultar-adoptados');

// Oculta las tarjetas que no cumplen el filtro y actualiza el contador
const filtrar = () => {
  const tamano = filtroTamano.value;
  let visibles = 0;

  document.querySelectorAll('.tarjeta').forEach((tarjeta) => {
    const otroTamano = tamano !== '' && tarjeta.dataset.tamano !== tamano;
    const esAdoptadoOculto = ocultarAdoptados.checked && tarjeta.dataset.adoptado === 'true';
    const ocultar = otroTamano || esAdoptadoOculto;

    tarjeta.classList.toggle('oculto', ocultar);
    if (!ocultar) {
      visibles++;
    }
  });

  document.querySelector('#bloque-adoptados').classList.toggle('oculto', ocultarAdoptados.checked);
  document.querySelector('#contador').textContent = visibles;
};

filtroTamano?.addEventListener('change', filtrar);
ocultarAdoptados?.addEventListener('change', filtrar);

// Detalle (voluntario): al cambiar la casilla de adoptado se envía el formulario
document.querySelector('#adoptado')?.addEventListener('change', () => {
  document.querySelector('#form-adoptado').submit();
});

// Inicio (admin): modal de alta de un animal
const modalAlta = document.querySelector('#modal-alta');
const formAlta = document.querySelector('#form-alta');
const mensajeErrores = document.querySelector('#mensaje-errores');

document.querySelector('#abrir-alta')?.addEventListener('click', () => {
  modalAlta.showModal();
});

document.querySelector('#cerrar-alta')?.addEventListener('click', () => {
  modalAlta.close();
});

// Si el servidor ha devuelto errores, el modal se abre solo al cargar la página
if (modalAlta?.dataset.conErrores === 'true') {
  modalAlta.showModal();
}

// Comprueba el formulario de alta y devuelve la lista de errores (las mismas reglas que el servidor)
const comprobarAlta = () => {
  const errores = [];
  if (formAlta.nombre.value.trim() === '') errores.push('El nombre es obligatorio');
  if (formAlta.raza.value.trim() === '') errores.push('La raza es obligatoria');
  if (formAlta.especie.value === '') errores.push('Elige una especie');
  if (formAlta.sexo.value === '') errores.push('Elige el sexo');
  if (formAlta.tamano.value === '') errores.push('Elige un tamaño');
  if (!(Number(formAlta.edadMeses.value) > 0)) errores.push('La edad debe ser un número mayor que 0');
  if (!(Number(formAlta.peso.value) > 0)) errores.push('El peso debe ser un número mayor que 0');
  if (formAlta.fechaIngreso.value === '' || new Date(formAlta.fechaIngreso.value) > new Date()) errores.push('Pon una fecha que no sea futura');
  return errores;
};

// Al cambiar un campo: se escriben en el modal los errores que queden
formAlta?.addEventListener('change', () => {
  mensajeErrores.textContent = comprobarAlta().join('. ');
});

// Al enviar: si hay errores, se muestran y no se envía
formAlta?.addEventListener('submit', (ev) => {
  const errores = comprobarAlta();
  if (errores.length > 0) {
    ev.preventDefault();
    mensajeErrores.textContent = errores.join('. ');
  }
});
