/* -------------------------
   MENU: active al hacer click
   ------------------------- */
 document.addEventListener('DOMContentLoaded', () => {
      const dropdowns = document.querySelectorAll('.dropdown');
      const navLinks = document.querySelectorAll('.nav-link');
  

      // Agregar click en los links normales para que marquen active visualmente
      navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          // NOTA: si realmente quieres navegar a otra página, no llames e.preventDefault()
          // Aquí dejamos que navegue, pero si quieres ver el efecto sin salir, descomenta:
          // e.preventDefault();
          navLinks.forEach(l => l.classList.remove('active-link'));
          link.classList.add('active-link');
        });
      });

      // Abrir/cerrar dropdowns por click, y cerrar otros abiertos
      dropdowns.forEach(drop => {
        const btn = drop.querySelector('.drop-btn');

        btn.addEventListener('click', (event) => {
          event.stopPropagation(); // evita que el document click cierre inmediatamente
          const isOpen = drop.classList.contains('open');

          // cerrar todos antes
          dropdowns.forEach(d => {
            d.classList.remove('open');
            const b = d.querySelector('.drop-btn');
            if (b) b.setAttribute('aria-expanded', 'false');
          });

          // si no estaba abierto, abrirlo
          if (!isOpen) {
            drop.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
          } else {
            drop.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
          }
        });
      });

      // Cerrar dropdown si se hace click fuera
      document.addEventListener('click', (e) => {
        dropdowns.forEach(drop => {
          if (drop.classList.contains('open')) {
            // Si el click está fuera del dropdown, lo cerramos
            if (!drop.contains(e.target)) {
              drop.classList.remove('open');
              const b = drop.querySelector('.drop-btn');
              if (b) b.setAttribute('aria-expanded', 'false');
            }
          }
        });
      });

      // Cerrar con ESC
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          dropdowns.forEach(drop => {
            drop.classList.remove('open');
            const b = drop.querySelector('.drop-btn');
            if (b) b.setAttribute('aria-expanded', 'false');
          });
        }
      });
    });

//otro//

// Espera a que DOM esté listo
document.addEventListener('DOMContentLoaded', () => {

  const cards = document.querySelectorAll('.service-card');

  cards.forEach(card => {
    // por seguridad: asegura que la imagen exista (si usas data-img para lazy load)
    const img = card.querySelector('.service-img');
    const dataImg = card.getAttribute('data-img');
    if (img && dataImg && !img.src) {
      img.src = dataImg;
    }

    // listener que alterna la clase 'active'
    card.addEventListener('click', (e) => {
      // evita que texto seleccionado o enlaces provoquen problemas
      e.preventDefault();

      // toggle para mostrar/ocultar
      card.classList.toggle('active');
    });

    // soporte: permitir volver con teclado (Enter / Space)
    card.setAttribute('tabindex', '0');
    card.addEventListener('keyup', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        card.classList.toggle('active');
      }
    });
  });

});





