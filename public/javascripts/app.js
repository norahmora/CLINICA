// JavaScript del navegador — Refugio de Animales

// Detalle: abrir y cerrar la foto en grande
const modalFoto = document.querySelector('#modal-foto');

document.querySelector('#ver-foto')?.addEventListener('click', () => {
  modalFoto.showModal();
});

document.querySelector('#cerrar-foto')?.addEventListener('click', () => {
  modalFoto.close();
});
