// Fade-in on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // stops after the first reveal
    }
  });
}, { threshold: 0.1 }); // triggers when 10% of the element is on screen
 
document.querySelectorAll('section, h1, h2, h3, p, ul, img').forEach(el => observer.observe(el));