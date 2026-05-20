// Unity Christian School — small interactive bits for the static site.
// No build step, no framework. Loaded with `<script defer>` from every page.

(function () {
  // ---- Header: add .is-scrolled when the page has scrolled.
  const header = document.querySelector('.ucs-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---- Mobile menu: hamburger button toggles `.is-open` on the nav.
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const nav     = document.querySelector('[data-menu]');
  if (menuBtn && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('has-menu-open', open);
    };
    menuBtn.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  }

  // ---- Smooth in-page anchors only (cross-page links keep default behavior).
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    });
  });
})();
