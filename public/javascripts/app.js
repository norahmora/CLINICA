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
