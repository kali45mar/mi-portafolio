const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("navMenu");

// Función reutilizable para cerrar el menú
const closeMenu = () => {
    nav.classList.remove("active");
    toggle.classList.remove("active");
    toggle.textContent = "☰";
};

toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    nav.classList.toggle("active");
    toggle.classList.toggle("active");
    toggle.textContent = toggle.classList.contains("active") ? "✖" : "☰";
});

/* 🔥 CERRAR AL TOCAR UN ENLACE DEL MENÚ */
const navLinks = nav.querySelectorAll("a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        closeMenu();
    });
});

/* 🔥 CERRAR AL TOCAR CUALQUIER PARTE DE LA PANTALLA */
document.addEventListener("click", (e) => {
    const clickDentroMenu = nav.contains(e.target);
    const clickEnBoton = toggle.contains(e.target);

    if (!clickDentroMenu && !clickEnBoton) {
        closeMenu();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
        closeMenu();
    }
});