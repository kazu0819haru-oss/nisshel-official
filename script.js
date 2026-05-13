// Scroll reveal: add .reveal then .is-visible when in view
const revealTargets = document.querySelectorAll(
  '.section__head, .about, .members, .schedule__item, .disco__card, .video__feature, .video__item, .video__cta, .news__item, .sns__card, .contact'
);
revealTargets.forEach((el) => el.classList.add('reveal'));

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealTargets.forEach((el) => io.observe(el));

// Close mobile menu after navigation click
const toggle = document.getElementById('nav-toggle');
document.querySelectorAll('.nav__menu a').forEach((a) => {
  a.addEventListener('click', () => {
    if (toggle) toggle.checked = false;
  });
});

// Hero gallery: first slide stays first, rest are shuffled. Auto-rotate.
(function initHeroGallery() {
  const gallery = document.querySelector('[data-hero-gallery]');
  if (!gallery) return;

  const slides = Array.from(gallery.querySelectorAll('.hero__slide'));
  if (slides.length < 2) return;

  const first = slides[0];
  const rest = slides.slice(1);

  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }

  const ordered = [first, ...rest];
  ordered.forEach((s) => gallery.appendChild(s));

  let current = 0;
  const INTERVAL_MS = 4500;

  setInterval(() => {
    ordered[current].classList.remove('is-active');
    current = (current + 1) % ordered.length;
    const next = ordered[current];
    const img = next.querySelector('img');
    if (img) {
      img.style.animation = 'none';
      void img.offsetWidth;
      img.style.animation = '';
    }
    next.classList.add('is-active');
  }, INTERVAL_MS);
})();

// Video: click thumbnail → swap to YouTube iframe with autoplay
document.querySelectorAll('[data-video-id]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.classList.contains('is-playing')) return;
    const id = btn.dataset.videoId;
    const thumb = btn.querySelector('.video__thumb');
    if (!thumb) return;
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0`;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.title = btn.getAttribute('aria-label') || 'YouTube video';
    thumb.appendChild(iframe);
    btn.classList.add('is-playing');
  });
});
