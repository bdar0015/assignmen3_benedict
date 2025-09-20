// Navigation Alert (Optional for placeholder pages)
document.querySelectorAll('.cs-card-link').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = link.getAttribute('href');
    
    // Prevent navigation if the page doesn't exist yet
    if (href !== 'index.html') {
      e.preventDefault();
      alert(`This page ("${href}") is coming soon!`);
    }
  });
});

// Smooth scroll (already handled by CSS, but can also use this JS enhancement)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
