const btnVer = document.getElementById('verCredencialBtn');
const contenedor = document.getElementById('contenedorCredencial');
const btnCerrar = document.getElementById('cerrarBtn');

btnVer.addEventListener('click', () => {
    // MODIFICADO: Usamos visibility para que el espacio del botón se mantenga y no salte el diseño
    btnVer.style.visibility = 'hidden'; 
    contenedor.classList.add('show');
});

btnCerrar.addEventListener('click', () => {
    contenedor.classList.remove('show');
    // MODIFICADO: Esperamos a que termine la animación para mostrar el botón
    setTimeout(() => {
        btnVer.style.visibility = 'visible';
    }, 400); 
});

// MODIFICADO: Cerrar también si se hace clic fuera de la tarjeta (en el fondo oscuro)
contenedor.addEventListener('click', (e) => {
    if (e.target === contenedor) {
        btnCerrar.click();
    }
});