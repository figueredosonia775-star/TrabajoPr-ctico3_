/** 
 * EDU METRICS - Lógica del Lado del Cliente
 * Este script gestiona las interacciones de la interfaz, el modo de tema y animaciones de scroll.
 */

/* INICIALIZACIÓN: Se dispara cuando todo el contenido HTML ha sido procesado */
/* Este pedazo de código se ejecuta automáticamente cuando el navegador termina de cargar el HTML, activando todas las funciones interactivas del sitio. */
document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal(); // Inicializa animaciones de scroll
    initThemeToggle(); // Inicializa cambio de tema
    initMobileMenu(); // Inicializa menú móvil
}); // Cierre del listener

/* FUNCIÓN DE REVELACIÓN: Detecta cuándo un elemento entra en pantalla para animarlo */
/* Este pedazo de código configura un "observador" que detecta cuando el usuario baja con el scroll y hace que los elementos aparezcan suavemente en pantalla. */
function initScrollReveal() {
    const observerOptions = { threshold: 0.15 };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
} // Fin de scroll reveal

/* FUNCIÓN DE TEMA: Gestiona el cambio visual entre Modo Claro y Modo Oscuro */
/* Este pedazo de código gestiona el botón de tema, permitiendo al usuario alternar entre el modo oscuro y el modo claro al hacer clic. */
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    const icon = themeBtn.querySelector('i');

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        icon.className = document.body.classList.contains('light-mode') ? 'fas fa-sun' : 'fas fa-moon';
    });
} // Fin de tema

/* MENÚ MÓVIL: Controla la visibilidad del menú en pantallas pequeñas */
/* Este pedazo de código controla el menú hamburguesa en dispositivos móviles, mostrando u ocultando los enlaces de navegación al tocar el icono. */
function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');
    
    toggle?.addEventListener('click', () => {
        nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Lógica para el Modal de Autenticación
const modal = document.getElementById('auth-modal');
const loginBtn = document.getElementById('login-trigger');
const closeBtn = document.querySelector('.close-modal');

loginBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Cerrar si hace clic fuera del contenido
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});

const tabBtns = document.querySelectorAll('.tab-btn');
const forms = document.querySelectorAll('.auth-form');

//cambiar entre ventanas inicio, registrarse
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Quitar clase active de todos los botones
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Ocultar todos los formularios
        forms.forEach(f => f.style.display = 'none');
        
        // Mostrar el formulario seleccionado
        const targetForm = document.getElementById(btn.getAttribute('data-form'));
        targetForm.style.display = 'flex';
    });
});