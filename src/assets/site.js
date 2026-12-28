/* Grove Planner website. Everything on the page works without this file; it adds the menu,
 * the film's pause button, the header shadow on scroll and the fade-in as sections arrive. */

// Header: a firmer background once the page has scrolled.
const header = document.querySelector('[data-header]');
const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 24);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu.
const toggle = document.querySelector('[data-nav-toggle]');
const links = document.getElementById('nav-links');
if (toggle && links) {
  const set = (open) => { toggle.setAttribute('aria-expanded', String(open)); links.classList.toggle('is-open', open); };
  toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { set(false); toggle.focus(); } });
  matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches) set(false); });
}

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// The film: plays muted on loop while on screen, stops off screen, under reduced motion or when paused.
document.querySelectorAll('[data-film]').forEach((el) => {
  const video = el.querySelector('video');
  const btn = el.querySelector('[data-film-toggle]');
  const label = btn.querySelector('span');
  const s = { seen: false, held: reduce };
  if (reduce) video.removeAttribute('autoplay');
  const sync = () => {
    if (s.seen && !s.held) video.play().catch(() => {}); else video.pause();
    btn.setAttribute('aria-pressed', String(s.held));
    label.textContent = s.held ? 'Play film' : 'Pause film';
  };
  btn.addEventListener('click', () => { s.held = !s.held; sync(); });
  new IntersectionObserver(([e]) => { s.seen = e.isIntersecting; sync(); }, { threshold: 0.2 }).observe(el);
});

// Fade sections in as they arrive. Content is visible if this never runs.
if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
} else {
  document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
}
