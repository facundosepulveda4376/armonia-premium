// Abre y cierra el menu en celular
const menu = document.querySelector('.header--menu');
const botonMenu = document.querySelector('.header--menu--boton');

botonMenu.addEventListener('click', function () {
    menu.classList.toggle('abierto');
});
