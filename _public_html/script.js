document.addEventListener('DOMContentLoaded', function() {
    // Navegación suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Menú móvil
    const menuMovil = document.getElementById('menu-movil');
    const navegacion = document.getElementById('navegacion');

    menuMovil.addEventListener('click', function() {
        navegacion.classList.toggle('active');
    });

    navegacion.querySelectorAll('a').forEach(enlace => {
        enlace.addEventListener('click', function() {
            navegacion.classList.remove('active');
        });
    });

    // Animación al hacer scroll
    const secciones = document.querySelectorAll('section');

    const opcionesObservador = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observador = new IntersectionObserver((entradas, observador) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visible');
            }
        });
    }, opcionesObservador);

    secciones.forEach(seccion => {
        observador.observe(seccion);
    });

    // Efecto en el encabezado al hacer scroll
    const encabezado = document.querySelector('.encabezado-principal');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            encabezado.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            encabezado.style.boxShadow = '0 2px 10px rgba(0,0,0,0.15)';
        } else {
            encabezado.style.backgroundColor = 'var(--color-secundario)';
            encabezado.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
        }
    });

    // Manejo del formulario de contacto
    const formularioContacto = document.querySelector('.formulario-contacto');
    if (formularioContacto) {
        formularioContacto.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Aquí iría la lógica para enviar el formulario
            alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
            formularioContacto.reset();
        });
    }
});