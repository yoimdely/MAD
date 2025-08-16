document.getElementById('year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.section, .card, .portfolio-grid img').forEach(el => {
  el.classList.add('hidden');
  observer.observe(el);
});
