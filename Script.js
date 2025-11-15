/* ---------------------------------- */
/* --- 1. SCRIPT MENÚ HAMBURGUESA --- */
/* ---------------------------------- */
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

// Comprobamos que existan antes de añadir el listener
if (hamburger && navMenu) {
    hamburger.addEventListener("click", mobileMenu);

    function mobileMenu() {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    }

    // Cierra el menú si se hace clic en un enlace (para navegación en la misma página)
    const navLinks = document.querySelectorAll(".nav-menu li a");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (navMenu.classList.contains("active")) {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            }
        });
    });
}


/* --------------------------------------- */
/* --- 2. SCRIPT BOTÓN VOLVER ARRIBA --- */
/* --------------------------------------- */
// Obtener el botón
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Mostrar u ocultar el botón basado en el scroll
window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    if (scrollTopBtn) {
        if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
            scrollTopBtn.style.display = "block";
        } else {
            scrollTopBtn.style.display = "none";
        }
    }
}

// Función para volver arriba al hacer clic
if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
        document.body.scrollTop = 0; // Para Safari
        document.documentElement.scrollTop = 0; // Para Chrome, Firefox, IE y Opera
    });
}