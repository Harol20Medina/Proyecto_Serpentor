// Scroll suave y compensar navbar fijo (~80px)
document.querySelectorAll('a.navlink').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  });
});

// Resaltar link activo según sección visible
const links = [...document.querySelectorAll('a.navlink')];
const map = links.reduce((acc, link) => {
  const id = link.getAttribute('href');
  if (id && id.startsWith('#')) acc[id] = link;
  return acc;
}, {});

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      const id = '#' + entry.target.id;
      if (map[id]) {
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          map[id].classList.add('active');
        }
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 }
);

document.querySelectorAll('main section[id]').forEach(sec => observer.observe(sec));
