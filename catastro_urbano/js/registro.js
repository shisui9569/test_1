// CÓDIGO JAVASCRIPT CON ANIMACIONES BRUTALES
document.addEventListener('DOMContentLoaded', function() {
  // Efecto de partículas
  if (document.getElementById('particles-js')) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: "#3498db" },
        shape: { type: "circle" },
        opacity: { value: 0.5, random: true },
        size: { value: 3, random: true },
        line_linked: { enable: true, distance: 150, color: "#3498db", opacity: 0.4, width: 1 },
        move: { enable: true, speed: 3, direction: "none", random: true, straight: false, out_mode: "out" }
      }
    });
  }

  // Header scroll effect
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mostrar elementos al hacer scroll
  const sections = document.querySelectorAll('.section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(section => {
    observer.observe(section);
  });

  // Chat de WhatsApp mejorado
  const chatToggle = document.getElementById('chatToggle');
  const closeBtn = document.getElementById('closeChat');
  const chatContent = document.getElementById('chatContent');
  const whatsappChat = document.querySelector('.whatsapp-chat');

  // Mostrar chat con retraso
  setTimeout(() => {
    whatsappChat.classList.add('show');
  }, 3000);

  chatToggle.addEventListener('click', function() {
    chatContent.classList.toggle('active');
  });

  closeBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    chatContent.classList.remove('active');
  });

  // Efecto hover en tarjetas
  const cards = document.querySelectorAll('.module-card, .benefit-item');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const x = e.clientX - card.getBoundingClientRect().left;
      const y = e.clientY - card.getBoundingClientRect().top;
      
      const centerX = card.offsetWidth / 2;
      const centerY = card.offsetHeight / 2;
      
      const angleX = (y - centerY) / 20;
      const angleY = (centerX - x) / 20;
      
      card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
  });

  // Inicializar carousel
  if (document.querySelector('.swiper-container')) {
    const swiper = new Swiper('.swiper-container', {
      loop: true,
      autoplay: { delay: 5000 },
      pagination: { el: '.swiper-pagination', clickable: true },
      navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
      effect: 'coverflow',
      coverflowEffect: {
        rotate: 10,
        stretch: 0,
        depth: 100,
        modifier: 2,
        slideShadows: true
      }
    });
  }

  // Efecto de escritura en títulos
  const typewriterElements = document.querySelectorAll('.typewriter');
  typewriterElements.forEach(el => {
    const text = el.textContent;
    el.textContent = '';
    
    let i = 0;
    const typing = setInterval(() => {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(typing);
      }
    }, 100);
  });

  // Efecto de ondas al hacer clic en botones
  const buttons = document.querySelectorAll('.btn, .option-btn');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;
      
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
        window.location.href = this.href;
      }, 1000);
    });
  });
});

// Añadir estilos dinámicos para el efecto ripple
const style = document.createElement('style');
style.textContent = `
  .ripple {
    position: absolute;
    background: rgba(255, 255, 255, 0.6);
    border-radius: 50%;
    transform: scale(0);
    animation: ripple 0.6s linear;
    pointer-events: none;
  }
  
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);