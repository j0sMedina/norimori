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

// Apertura de Inicio: logo con ojo abierto -> parpadeo y destello -> círculo que revela la página
(() => {
  const root = document.documentElement;
  const intro = document.getElementById('intro');
  if (!intro || !root.classList.contains('intro-on')) return;

  let ended = false;
  const finish = () => {               // la página arranca sus animaciones y se quita la pantalla
    if (ended) return; ended = true;
    root.classList.remove('intro-on');
    intro.remove();
  };
  const reveal = () => {
    if (intro.classList.contains('intro--out') || intro.classList.contains('intro--fade')) return;
    const eye = intro.querySelector('.nm-guino').getBoundingClientRect();
    intro.style.setProperty('--ex', (eye.left + eye.width / 2) + 'px');
    intro.style.setProperty('--ey', (eye.top + eye.height / 2) + 'px');
    const iris = window.CSS && CSS.registerProperty !== undefined &&
                 CSS.supports('mask-image', 'radial-gradient(circle at 50% 50%, #000, transparent)');
    intro.classList.add(iris ? 'intro--out' : 'intro--fade');
    root.classList.remove('intro-on');  // la página empieza a animarse mientras el círculo se abre
    root.classList.add('intro-closing');
    setTimeout(finish, 1100);
  };

  let started = false;
  const play = () => {
    if (started) return; started = true;
    intro.classList.add('intro--play');
    setTimeout(reveal, 2500);          // ~1.5 s de parpadeo + 1 s mostrando el guiño
  };
  if (document.readyState === 'complete') play();
  else { window.addEventListener('load', play); setTimeout(play, 3500); }

  // seguridad: clic o tecla para saltar; y si la página vuelve desde caché no repite la pantalla
  intro.addEventListener('click', () => { play(); reveal(); });
  window.addEventListener('keydown', () => { play(); reveal(); }, { once: true });
  window.addEventListener('pageshow', (e) => { if (e.persisted) finish(); });
})();
