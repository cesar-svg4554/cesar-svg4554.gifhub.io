document.addEventListener('DOMContentLoaded', function() {
  // Smooth scroll for nav links
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          // Remover animación previa si existe
          target.classList.remove('section-transition');
          // Forzar reflow para reiniciar animación
          void target.offsetWidth;
          target.classList.add('section-transition');
        }
        document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Simple add to cart alert
  document.querySelectorAll('.btn-buy').forEach(btn => {
    btn.addEventListener('click', function() {
      alert('¡Producto agregado al carrito!');
    });
  });

  // Animación fade-in al hacer scroll
  const fadeEls = document.querySelectorAll('.fade-in');
  const observer = new window.IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  fadeEls.forEach(el => observer.observe(el));
});
