(() => {
  'use strict';

  const revealItems = [...document.querySelectorAll('.reveal')];
  const sections = [...document.querySelectorAll('main > section')];
  const dots = [...document.querySelectorAll('.rail a')];

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const index = sections.indexOf(entry.target);
        dots.forEach((dot, dotIndex) => {
          dot.classList.toggle('active', index === dotIndex);
          if (index === dotIndex) dot.setAttribute('aria-current', 'page');
          else dot.removeAttribute('aria-current');
        });
      });
    }, { threshold: 0.55 });
    sections.forEach((section) => sectionObserver.observe(section));
  } else {
    revealItems.forEach((item) => item.classList.add('in'));
  }

  // Page-style keyboard navigation without trapping normal typing.
  window.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(event.key)) return;
    const currentIndex = sections.findIndex((section) => {
      const rect = section.getBoundingClientRect();
      return rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.5;
    });
    if (currentIndex < 0) return;
    const delta = event.key === 'ArrowDown' || event.key === 'PageDown' ? 1 : -1;
    const target = sections[Math.max(0, Math.min(sections.length - 1, currentIndex + delta))];
    if (target && target !== sections[currentIndex]) {
      event.preventDefault();
      target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  });

  const listenToggle = document.getElementById('listenToggle');
  const spotifyPlayer = document.getElementById('spotifyPlayer');

  if (listenToggle && spotifyPlayer) {
    listenToggle.addEventListener('click', () => {
      const isOpen = listenToggle.getAttribute('aria-expanded') === 'true';
      listenToggle.setAttribute('aria-expanded', String(!isOpen));

      if (isOpen) {
        spotifyPlayer.classList.remove('is-open');
        window.setTimeout(() => {
          if (listenToggle.getAttribute('aria-expanded') === 'false') {
            spotifyPlayer.hidden = true;
          }
        }, 550);
      } else {
        spotifyPlayer.hidden = false;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => spotifyPlayer.classList.add('is-open'));
        });
      }
    });
  }

})();
