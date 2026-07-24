// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  // 1. Form
  const btn = document.getElementById('button');
  const form = document.getElementById('form');
  const formMessage = document.getElementById('formMessage');

  if (form) {
    
    if (typeof emailjs !== 'undefined') {
      emailjs.init({
        publicKey: "AvkACBnSVPmlCBwpQ",
      });
    }

    form.addEventListener('submit', function(event) {
      event.preventDefault();

      // Clear previous message
      if (formMessage) {
        formMessage.textContent = '';
        formMessage.className = 'form-message';
      }

      // Get values
      const nombre = document.getElementById('nombre').value.trim();
      const apellido = document.getElementById('apellido').value.trim();
      const email = document.getElementById('email').value.trim();
      const telefono = document.getElementById('telefono').value.trim();
      const mensaje = document.getElementById('mensaje').value.trim();

      // Basic validation
      if (!nombre || !apellido || !email || !telefono || !mensaje) {
        if (formMessage) {
          formMessage.textContent = 'Por favor, llena todos los campos del formulario.';
          formMessage.className = 'form-message error';
        }
        return;
      }

      if (btn) {
        btn.value = 'ENVIANDO...';
        btn.textContent = 'ENVIANDO...';
        btn.disabled = true;
      }

      const serviceID = 'service_bnztm1o';
      const templateID = 'template_cxjxt2y';

      emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
          if (btn) {
            btn.value = 'ENVIAR';
            btn.textContent = 'ENVIAR';
            btn.disabled = false;
          }
          if (formMessage) {
            formMessage.textContent = '¡¡Tu formulario ha sido enviado con éxito!!.';
            formMessage.className = 'form-message success';
          }
          form.reset();
        }, (err) => {
          if (btn) {
            btn.value = 'ENVIAR';
            btn.textContent = 'ENVIAR';
            btn.disabled = false;
          }
          console.error('Error al enviar con EmailJS:', err);
          if (formMessage) {
            formMessage.textContent = 'Hubo un error al enviar, por favor intenta de nuevo más tarde.';
            formMessage.className = 'form-message error';
          }
        });
    });
  }

  // 2. Mobile Navigation Toggle (hamburger)
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    const closeMenu = () => {
      primaryNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close when a link inside the menu is tapped
    primaryNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close if the viewport grows back to desktop so the panel isn't left stuck open
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  // 3. Active Link Highlighting based on URL
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('nav ul li');
  
  navLinks.forEach(link => {
    const anchor = link.querySelector('a');
    if (anchor) {
      const href = anchor.getAttribute('href');
      // Check if current path ends with href or if it's home and path is empty/index.html
      if (currentPath.endsWith(href) || 
          (href === 'index.html' && (currentPath.endsWith('/') || currentPath === ''))) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });

  // 4. Scroll Animation (Intersection Observer)
  const fadeEls = document.querySelectorAll('.fade-up');
  
  if (fadeEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });
    
    fadeEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all elements if IntersectionObserver is not supported
    fadeEls.forEach(el => el.classList.add('visible'));
  }
});
