// Menú hamburguesa (solo se ve en tablet/celular)
document.querySelectorAll('.nav-toggle').forEach((btn) => {
  const header = btn.closest('.header');
  btn.addEventListener('click', () => {
    const open = header.classList.toggle('nav-open');
    btn.setAttribute('aria-expanded', String(open));
  });
  header.querySelectorAll('.nav a').forEach((a) =>
    a.addEventListener('click', () => {
      header.classList.remove('nav-open');
      btn.setAttribute('aria-expanded', 'false');
    })
  );
});

// Animaciones al hacer scroll: agrega .is-visible cuando el elemento entra en pantalla
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('is-visible');
      // quita el retraso después de entrar para que el hover responda al instante
      el.addEventListener('transitionend', () => el.classList.add('done'), { once: true });
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}
