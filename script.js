document.addEventListener('DOMContentLoaded', function() {
    
    // --- Lógica del Scroll de Testimonios ---
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Función para calcular el ancho de desplazamiento
    const getScrollAmount = () => {
        // Desplaza el ancho de una tarjeta + el gap (aprox)
        const cardWidth = document.querySelector('.testimonial-card').offsetWidth;
        return cardWidth + 25; // 25px aproximado de gap/margen
    };

    nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    });

    // --- Validación de Formulario y Envío ---
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const mensaje = document.getElementById('mensaje').value;
        const emailInput = document.getElementById('email');

        // Validación simple de email con Regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            emailInput.classList.add('is-invalid');
            return;
        } else {
            emailInput.classList.remove('is-invalid');
        }

        // Simulación de envío de correo
        const mailtoLink = `mailto:citas@pawsveterinaria.do?subject=Consulta de ${nombre}&body=Email: ${email}%0D%0A%0D%0AMensaje:%0D%0A${mensaje}`;
        
        // Disparar la apertura de la app de correo
        window.location.href = mailtoLink;

        // Mostrar Modal de Confirmación
        // Usamos Bootstrap 5 API para mostrar el modal
        const myModal = new bootstrap.Modal(document.getElementById('confirmModal'));
        myModal.show();
        
        // Resetear formulario
        contactForm.reset();
    });

    // --- Smooth Scroll para enlaces del menú ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            const headerOffset = 70; // Altura aproximada del menú fijo
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            
            // Cerrar menú móvil si está abierto
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if(navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: true
                });
                bsCollapse.hide();
            }
        });
    });
});