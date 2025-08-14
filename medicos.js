// parallax.js

document.addEventListener('DOMContentLoaded', function () {
    const elementosAnimados = document.querySelectorAll('.fade-in');

    function mostrarElementos() {
        const trigger = window.innerHeight * 0.85;
        elementosAnimados.forEach(el => {
            const top = el.getBoundingClientRect().top;
            if (top < trigger) {
                el.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', mostrarElementos);
    mostrarElementos(); // Ejecutar al cargar
});
