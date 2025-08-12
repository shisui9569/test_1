document.addEventListener('DOMContentLoaded', function() {
    initCarousel();
});

function initCarousel() {
    const carousel = document.querySelector('.carousel');
    const inner = carousel.querySelector('.carousel-inner');
    const items = carousel.querySelectorAll('.carousel-item');
    const prevBtn = carousel.querySelector('.prev');
    const nextBtn = carousel.querySelector('.next');
    const indicators = carousel.querySelectorAll('.indicator');

    let currentIndex = 0;
    let intervalId = null;
    const intervalDuration = 5000;

    function showSlide(index) {
        // Actualizar visibilidad de slides
        items.forEach((item, i) => {
            item.classList.toggle('active', i === index);
            item.setAttribute('aria-hidden', i !== index);
        });

        // Actualizar indicadores
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle('active', i === index);
        });

        currentIndex = index;
        resetInterval();
    }

    function nextSlide() {
        showSlide((currentIndex + 1) % items.length);
    }

    function prevSlide() {
        showSlide((currentIndex - 1 + items.length) % items.length);
    }

    function startInterval() {
        intervalId = setInterval(nextSlide, intervalDuration);
    }

    function resetInterval() {
        clearInterval(intervalId);
        startInterval();
    }

    // Event listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => showSlide(index));
    });

    // Controles de teclado
    carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
    });

    // Pausar/reanudar con hover
    carousel.addEventListener('mouseenter', () => clearInterval(intervalId));
    carousel.addEventListener('mouseleave', startInterval);

    // Inicializar
    showSlide(0);
    startInterval();
}