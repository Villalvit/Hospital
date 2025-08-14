// parallax.js - Script específico para tu HTML

document.addEventListener('DOMContentLoaded', function() {
    // Seleccionar todas las secciones con clase parallax
    const parallaxElements = document.querySelectorAll('.parallax');
    const contenidoElements = document.querySelectorAll('.contenido');

    // Función principal para el efecto parallax
    function updateParallax() {
        const scrollTop = window.pageYOffset;

        parallaxElements.forEach((element, index) => {
            const rect = element.getBoundingClientRect();
            const speed = 0.5; // Velocidad del parallax
            
            // Solo aplicar parallax si el elemento está visible
            if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
                const yPos = -(scrollTop * speed);
                element.style.backgroundPosition = `center ${yPos}px`;
                
                // Añadir clase cuando esté en vista
                element.classList.add('in-view');
            } else {
                element.classList.remove('in-view');
            }
        });
    }

    // Función para animaciones de scroll
    function handleScrollAnimations() {
        const windowHeight = window.innerHeight;
        const scrollTop = window.pageYOffset;

        contenidoElements.forEach((content) => {
            const rect = content.getBoundingClientRect();
            
            // Si el elemento está en vista
            if (rect.top < windowHeight * 0.8 && rect.bottom > windowHeight * 0.2) {
                content.style.opacity = '1';
                content.style.transform = 'translateY(0)';
            }
        });
    }

    // Smooth scroll para los enlaces del menú
    function initSmoothScroll() {
        const menuLinks = document.querySelectorAll('nav a[href*="#"]');
        
        menuLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Si es un enlace a una sección de la misma página
                if (href.includes('#') && !href.includes('.html')) {
                    e.preventDefault();
                    const targetId = href.split('#')[1];
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        const offsetTop = targetElement.offsetTop - 120; // Ajuste para el header
                        
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }

    // Intersection Observer para mejores animaciones
    function initIntersectionObserver() {
        const options = {
            threshold: 0.3,
            rootMargin: '-50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    
                    // Añadir animación específica al contenido
                    const contenido = entry.target.querySelector('.contenido');
                    if (contenido) {
                        contenido.style.animationPlayState = 'running';
                    }
                } else {
                    entry.target.classList.remove('in-view');
                }
            });
        }, options);

        // Observar todas las secciones parallax
        parallaxElements.forEach(element => {
            observer.observe(element);
        });
    }

    // Optimización del scroll con throttle
    let ticking = false;
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateParallax();
                handleScrollAnimations();
                ticking = false;
            });
            ticking = true;
        }
    }

    // Event listeners
    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', () => {
        requestTick();
        setVHProperty();
    });

    // Ajustar altura de viewport en móviles
    function setVHProperty() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }

    // Detección de dispositivos móviles para optimizar rendimiento
    function isMobile() {
        return window.innerWidth <= 768 || 
               /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }

    // Configuración inicial diferente para móviles
    if (isMobile()) {
        // En móviles, desactivar background-attachment: fixed para mejor rendimiento
        parallaxElements.forEach(element => {
            element.style.backgroundAttachment = 'scroll';
        });
    }

    // Preload de imágenes para mejor rendimiento
    function preloadImages() {
        const images = [
            'img/consulta.jpg',
            'img/laboratorio.jpg',
            'img/farmacia.jpg',
            'img/rayosx.jpg',
            'img/ultrasonido.jpg'
        ];

        images.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }

    // Inicializar todo
    setVHProperty();
    initSmoothScroll();
    initIntersectionObserver();
    preloadImages();
    
    // Ejecutar una vez al cargar
    setTimeout(() => {
        updateParallax();
        handleScrollAnimations();
    }, 100);

    // Añadir efecto de carga inicial
    parallaxElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
        }, index * 200);
    });
});

