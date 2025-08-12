    // JavaScript del Carrusel 

        document.addEventListener('DOMContentLoaded', function() {
            const slide = document.querySelector('.carousel-slide');
            const images = document.querySelectorAll('.carousel-slide img');
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            const indicatorsContainer = document.getElementById('indicators');
            const captionTitle = document.querySelector('.carousel-caption h3');
            const captionText = document.querySelector('.carousel-caption p');
            
            // Textos para cada imagen
            const captions = [
                { title: "Imagen 1", text: "Descripción de la primera imagen" },
                { title: "Imagen 2", text: "Descripción de la segunda imagen" },
                { title: "Imagen 3", text: "Descripción de la tercera imagen" },
                { title: "Imagen 4", text: "Descripción de la cuarta imagen" },
                { title: "Imagen 5", text: "Descripción de la quinta imagen" }
            ];
            
            let counter = 0;
            const size = images[0].clientWidth;
            
            // Configuración inicial
            slide.style.transform = 'translateX(' + (-size * counter) + 'px)';
            
            // Crear indicadores
            images.forEach((img, index) => {
                const indicator = document.createElement('div');
                indicator.classList.add('indicator');
                if (index === 0) indicator.classList.add('active');
                indicator.addEventListener('click', () => {
                    goToSlide(index);
                });
                indicatorsContainer.appendChild(indicator);
            });
            
            const indicators = document.querySelectorAll('.indicator');
            
            // Botón siguiente
            nextBtn.addEventListener('click', () => {
                if (counter >= images.length - 1) return;
                counter++;
                updateSlide();
            });
            
            // Botón anterior
            prevBtn.addEventListener('click', () => {
                if (counter <= 0) return;
                counter--;
                updateSlide();
            });
            
            // Función para actualizar el slide
            function updateSlide() {
                slide.style.transition = "transform 0.5s ease-in-out";
                slide.style.transform = 'translateX(' + (-size * counter) + 'px)';
                updateIndicators();
                updateCaption();
            }
            
            // Función para actualizar los indicadores
            function updateIndicators() {
                indicators.forEach((indicator, index) => {
                    if (index === counter) {
                        indicator.classList.add('active');
                    } else {
                        indicator.classList.remove('active');
                    }
                });
            }
            
            // Función para actualizar el texto
            function updateCaption() {
                captionTitle.textContent = captions[counter].title;
                captionText.textContent = captions[counter].text;
            }
            
            // Función para ir a un slide específico
            function goToSlide(index) {
                counter = index;
                updateSlide();
            }
            
            // Transición cuando llega al final/inicio
            slide.addEventListener('transitionend', () => {
                if (images[counter].id === 'lastClone') {
                    slide.style.transition = "none";
                    counter = images.length - 2;
                    slide.style.transform = 'translateX(' + (-size * counter) + 'px)';
                }
                
                if (images[counter].id === 'firstClone') {
                    slide.style.transition = "none";
                    counter = images.length - counter;
                    slide.style.transform = 'translateX(' + (-size * counter) + 'px)';
                }
            });
            
            // Autoplay (opcional)
            let interval = setInterval(() => {
                if (counter >= images.length - 1) {
                    counter = 0;
                } else {
                    counter++;
                }
                updateSlide();
            }, 5000);
            
            // Pausar autoplay al hacer hover
            const carousel = document.querySelector('.carousel-container');
            carousel.addEventListener('mouseenter', () => {
                clearInterval(interval);
            });
            
            carousel.addEventListener('mouseleave', () => {
                interval = setInterval(() => {
                    if (counter >= images.length - 1) {
                        counter = 0;
                    } else {
                        counter++;
                    }
                    updateSlide();
                }, 5000);
            });
            
            // Actualizar tamaño al redimensionar la ventana
            window.addEventListener('resize', () => {
                slide.style.transition = "none";
                slide.style.transform = 'translateX(' + (-images[0].clientWidth * counter) + 'px)';
            });
        });
