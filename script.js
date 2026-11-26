(function () {
  'use strict';
  var raiz = document.documentElement;

  // Tema claro / oscuro
  var botonTema = document.getElementById('tema');
  botonTema.addEventListener('click', function () {
    var nuevo = raiz.getAttribute('data-tema') === 'oscuro' ? 'claro' : 'oscuro';
    raiz.setAttribute('data-tema', nuevo);
    localStorage.setItem('tema', nuevo);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', nuevo === 'oscuro' ? '#0b1020' : '#f7f8fc');
  });

  // Menú móvil
  var menu = document.getElementById('menu');
  var enlaces = document.getElementById('enlaces');
  function cerrarMenu() {
    enlaces.classList.remove('abierto');
    menu.setAttribute('aria-expanded', 'false');
  }
  menu.addEventListener('click', function () {
    var abierto = enlaces.classList.toggle('abierto');
    menu.setAttribute('aria-expanded', String(abierto));
  });
  enlaces.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') cerrarMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') cerrarMenu();
  });

  // Aparición al hacer scroll
  var elementos = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    elementos.forEach(function (el) { obs.observe(el); });
  } else {
    elementos.forEach(function (el) { el.classList.add('visible'); });
  }

  // Enlace activo según la sección visible
  var secciones = document.querySelectorAll('main section[id]');
  var links = document.querySelectorAll('.enlaces a');
  if ('IntersectionObserver' in window) {
    var obsSec = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) {
            a.classList.toggle('activo', a.getAttribute('href') === '#' + en.target.id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secciones.forEach(function (s) { obsSec.observe(s); });
  }

  // Año del pie
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
