// Mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
menuButton.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileNav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

// Reveal sections as they enter the viewport
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

// Interactive illustrative range calculator
const distanceSlider = document.querySelector('#distance');
const distanceValue = document.querySelector('#distance-value');
const daysResult = document.querySelector('#days-result');
function updateRange() {
  const kmPerDay = Number(distanceSlider.value);
  distanceValue.textContent = `${kmPerDay} km`;
  daysResult.textContent = (600 / kmPerDay).toFixed(1);
}
distanceSlider.addEventListener('input', updateRange);
updateRange();

// Contact link feedback for demo links
document.querySelectorAll('a[href="#contact"]').forEach(link => {
  link.addEventListener('click', event => {
    if (link.classList.contains('circle-link')) {
      event.preventDefault();
      const toast = document.querySelector('.toast');
      toast.textContent = 'Vehicle details section — contact link coming soon.';
      toast.classList.add('show');
      window.setTimeout(() => toast.classList.remove('show'), 2600);
    }
  });
});
