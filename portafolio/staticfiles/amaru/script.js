document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Menu Handler ---
  const menuButton = document.getElementById('menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');
  const menuLinks = mobileMenu.querySelectorAll('a');

  const menuIconPath = 'M4 6h16M4 12h16M4 18h16';
  const closeIconPath = 'M6 18L18 6M6 6l12 12';
  
  let isMenuOpen = false;

  const toggleMenu = () => {
    isMenuOpen = !isMenuOpen;
    mobileMenu.classList.toggle('hidden');
    const iconPath = isMenuOpen ? closeIconPath : menuIconPath;
    menuIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${iconPath}"></path>`;
  };

  if (menuButton && mobileMenu && menuIcon) {
    menuButton.addEventListener('click', toggleMenu);
  }
  
  // Close menu when a link is clicked
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (isMenuOpen) {
        toggleMenu();
      }
    });
  });

  // --- CSRF Token Generation ---
  const generateCSRFToken = () => {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  };

  // Initialize CSRF token
  const csrfTokenInput = document.getElementById('csrf_token');
  if (csrfTokenInput) {
    csrfTokenInput.value = generateCSRFToken();
  }

  // --- Contact Form Handler ---
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(contactForm);
      const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
        csrf_token: formData.get('csrf_token')
      };

      // Validate form
      if (!data.name || !data.email || !data.message) {
        formStatus.textContent = 'Por favor, completa todos los campos.';
        formStatus.className = 'text-center mt-6 text-red-400';
        return;
      }

      // Validate length
      if (data.name.length > 100) {
        formStatus.textContent = 'El nombre no puede exceder 100 caracteres.';
        formStatus.className = 'text-center mt-6 text-red-400';
        return;
      }

      if (data.email.length > 255) {
        formStatus.textContent = 'El email no puede exceder 255 caracteres.';
        formStatus.className = 'text-center mt-6 text-red-400';
        return;
      }

      if (data.message.length > 2000) {
        formStatus.textContent = 'El mensaje no puede exceder 2000 caracteres.';
        formStatus.className = 'text-center mt-6 text-red-400';
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        formStatus.textContent = 'Por favor, ingresa un email válido.';
        formStatus.className = 'text-center mt-6 text-red-400';
        return;
      }

      // Show loading state
      formStatus.textContent = 'Enviando mensaje...';
      formStatus.className = 'text-center mt-6 text-highlight';
      
      const submitButton = contactForm.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;
      submitButton.textContent = 'Enviando...';
      submitButton.disabled = true;

      try {
        // Send to PHP backend
        const response = await fetch('send_email.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRF-Token': data.csrf_token
          },
          body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.success) {
          formStatus.textContent = '¡Mensaje enviado! Nos pondremos en contacto pronto.';
          formStatus.className = 'text-center mt-6 text-green-400';
          contactForm.reset();
          
          // Generate new CSRF token after successful submission
          if (csrfTokenInput) {
            csrfTokenInput.value = generateCSRFToken();
          }
          
          // Clear status message after a few seconds
          setTimeout(() => {
            formStatus.textContent = '';
          }, 5000);
        } else {
          throw new Error(result.message || 'Error en el servidor');
        }
      } catch (error) {
        console.error('Error sending form:', error);
        formStatus.textContent = 'Error al enviar el mensaje. Por favor, intenta nuevamente o contáctanos directamente.';
        formStatus.className = 'text-center mt-6 text-red-400';
      } finally {
        // Restore button state
        submitButton.textContent = originalText;
        submitButton.disabled = false;
      }
    });
  }
  
  // --- Footer Year ---
  const footerYear = document.getElementById('footer-year');
  if(footerYear) {
      const currentYear = new Date().getFullYear();
      footerYear.textContent = `© ${currentYear} eLabs.cl. Todos los derechos reservados.`
  }

});
