/* ==========================================
   SmoothMotion — Sitio web oficial
   Mockup interactivo + demo + reveal
   ========================================== */

/* ---------- Reveal on scroll ---------- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

/* ---------- Hamburger menu ---------- */
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileNav = document.getElementById('mobileNav');

if (hamburgerBtn && mobileNav) {
  hamburgerBtn.addEventListener('click', () => {
    const isOpen = hamburgerBtn.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', isOpen);
    mobileNav.setAttribute('aria-hidden', !isOpen);
  });

  // Close menu when a link is clicked
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      hamburgerBtn.classList.remove('open');
      mobileNav.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    });
  });
}

/* ==========================================
   Hero — rotación de los 11 paneles reales
   ========================================== */
(function () {
  const frame = document.getElementById('heroFrame');
  const titleEl = document.getElementById('heroTitle');
  const loader = document.getElementById('heroLoader');
  const dotsWrap = document.getElementById('heroDots');
  const wrap = document.getElementById('heroPanel');
  if (!frame || !dotsWrap) return;

  const PANELS = [
    { name: 'SmoothCurves', src: 'app/client/index.html?m=flow' },
    { name: 'SmoothText',   src: 'app/SmoothText/index.html' },
    { name: 'SmoothTypo',   src: 'app/SmoothTypo/index.html' },
    { name: 'SmoothTools',  src: 'app/client/index.html?m=scripts' },
    { name: 'SmoothComp',   src: 'app/client/index.html?m=comp' },
    { name: 'SmoothFX',     src: 'app/client/index.html?m=fx' },
    { name: 'SmoothColor',  src: 'app/client/index.html?m=color' },
    { name: 'SmoothAlign',  src: 'app/SmoothAlignPro/index.html' },
    { name: 'SmoothGuides', src: 'app/SmoothGuides/index.html' },
    { name: 'SmoothAnchor', src: 'app/client/index.html?m=anchor' },
    { name: 'SmoothExport', src: 'app/client/index.html?m=export' },
    { name: 'SmoothExplorer',  src: 'app/SmoothExplorer/index.html' },
    { name: 'SmoothTraductor', src: 'app/SmoothTraductor/index.html' },
    { name: 'SmoothPaste',     src: 'app/SmoothPaste/index.html' },
    { name: 'Smooth3D',        src: 'app/Smooth3D/index.html' },
    { name: 'SmoothTransition', src: 'app/SmoothTransition/index.html' },
  ];

  const INTERVAL = 5000;
  let idx = 0, timer = null, paused = false;

  PANELS.forEach((p, i) => {
    const d = document.createElement('button');
    d.type = 'button';
    d.className = 'hero-dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', p.name);
    d.addEventListener('click', () => { show(i); restart(); });
    dotsWrap.appendChild(d);
  });
  const dots = [...dotsWrap.children];

  function show(i) {
    idx = i;
    titleEl.textContent = PANELS[i].name;
    dots.forEach((d, j) => d.classList.toggle('active', j === i));
    loader.classList.remove('hidden');
    frame.style.opacity = '0';
    frame.setAttribute('src', PANELS[i].src);
  }
  function next() { if (!paused) show((idx + 1) % PANELS.length); }
  function start() { timer = setInterval(next, INTERVAL); }
  function restart() { clearInterval(timer); start(); }

  frame.addEventListener('load', () => {
    if (!frame.getAttribute('src')) return;
    setTimeout(() => { loader.classList.add('hidden'); frame.style.opacity = '1'; }, 220);
  });

  // Pausa la rotación mientras el ratón está encima (para interactuar)
  if (wrap) {
    wrap.addEventListener('mouseenter', () => { paused = true; });
    wrap.addEventListener('mouseleave', () => { paused = false; });
  }

  show(0);
  start();
})();

/* ==========================================
   Playground — paneles reales embebidos
   ========================================== */
const PANEL_INFO = {
  flow: {
    num: '01', name: 'SmoothCurves', tag: 'Editor de curvas de ease',
    body: 'El corazón de SmoothMotion. Edita curvas de aceleración en tiempo real y aplícalas a tus keyframes sin salir del panel.',
    list: ['Modos Ease, Speed, Elastic, Bounce y Custom', 'Aplica como expresión (EXPR) o horneado (KEYS)', 'Lee, invierte y aleatoriza curvas · bibliotecas de presets'],
  },
  text: {
    num: '02', name: 'SmoothText', tag: 'Animador de texto en vivo',
    body: 'Diseña animaciones de texto con vista previa en tiempo real y aplícalas a After Effects con expresiones fieles al preview. Anima por caracteres, palabras o líneas, con entrada y salida.',
    list: ['Easings Smooth, Back, Elastic, Bounce y más', 'Entrada + salida (Exit) con timing y dirección propios', 'Guarda tus presets y cópialos/pégalos entre proyectos'],
  },
  typo: {
    num: '03', name: 'SmoothTypo', tag: 'Herramientas de tipografía',
    body: 'Una barra de herramientas tipográficas para trabajar el texto como en un editor profesional.',
    list: ['Crear y dividir texto por líneas, palabras o letras', 'Resaltar, subrayar, tachar y buscar/reemplazar', 'Contador numérico y máquina de escribir'],
  },
  scripts: {
    num: '04', name: 'SmoothTools', tag: 'Scripts y utilidades',
    body: 'Tu caja de herramientas: una biblioteca de scripts personalizable más utilidades rápidas de flujo de trabajo.',
    list: ['Biblioteca de scripts con categorías y favoritos', 'Renombrar capas en lote y limpiar expresiones', 'Alinear/distribuir keys y precomponer inteligente'],
  },
  comp: {
    num: '05', name: 'SmoothComp', tag: 'Gestor de capas',
    body: 'Controla las capas de tu composición con filtros, colores y notas. La demo trae capas de ejemplo para que lo pruebes.',
    list: ['Filtra por tipo: nulls, sólidos, texto, shapes, cámaras…', 'Colorea por tipo automáticamente', 'Marca capas con keys / expresiones y añade notas'],
  },
  fx: {
    num: '06', name: 'SmoothFX', tag: 'Efectos de movimiento',
    body: 'Efectos de movimiento de uso diario, aplicados en un clic sin bucear en menús.',
    list: ['Camera Shake enlazado a un nulo', 'Wiggle paramétrico', 'Loop (cycle, ping-pong, continue) y fundidos'],
  },
  color: {
    num: '07', name: 'SmoothColor', tag: 'Gestión de color',
    body: 'Trabaja el color de tu proyecto con una paleta personal y acciones rápidas.',
    list: ['Selector con paleta personal guardable', 'Crea sólidos del tamaño de la comp', 'Aplica Fill o crea un control de color por expresiones'],
  },
  align: {
    num: '08', name: 'SmoothAlign', tag: 'Alinear y distribuir',
    body: 'Orden impecable en segundos: alinea y distribuye capas con precisión respecto a comp, área, selección o capa clave.',
    list: ['Seis alineaciones a bordes y centros', 'Distribución horizontal/vertical y por espacios', 'Espaciado personalizado en píxeles'],
  },
  guides: {
    num: '09', name: 'SmoothGuides', tag: 'Guías y safe zones',
    body: 'Guías, cuadrículas y safe zones profesionales con vista previa de la composición activa.',
    list: ['Cuadrícula, centro, márgenes y safe zones', 'Reglas y presets reutilizables', 'Importa y exporta tus configuraciones'],
  },
  anchor: {
    num: '10', name: 'SmoothAnchor', tag: 'Punto de ancla inteligente',
    body: 'Reposiciona el punto de ancla en 9 posiciones según el contenido o la máscara, sin que la capa se mueva en pantalla.',
    list: ['9 posiciones instantáneas', 'Detección inteligente por contenido/máscara', 'La capa no se desplaza al recolocar el ancla'],
  },
  export: {
    num: '11', name: 'SmoothExport', tag: 'Render y exportación',
    body: 'Manda tus composiciones a render con tus plantillas y mantén el proyecto limpio.',
    list: ['Añade comps a la cola de render', 'Plantillas de ajustes y módulos de salida', 'Limpia footage sin usar para optimizar el proyecto'],
  },
  explorer: {
    num: '12', name: 'SmoothExplorer', tag: 'Explorador de archivos',
    body: 'Un explorador de archivos dentro de After Effects: navega tus carpetas, previsualiza medios e importa con doble clic.',
    list: ['Miniaturas de imágenes y video · favoritos de carpetas', 'Reproductor de audio para escuchar antes de importar', 'Importa al proyecto o directo a la comp · tamaño de cuadrícula ajustable'],
  },
  translator: {
    num: '13', name: 'SmoothTraductor', tag: 'Traducir capas de texto',
    body: 'Traduce el texto de la capa seleccionada a decenas de idiomas y aplícalo en una copia, ocultando el original.',
    list: ['Detección automática de idioma o manual', 'Duplica la capa con la traducción y oculta la original', 'Edita la traducción antes de aplicarla'],
  },
  paste: {
    num: '14', name: 'SmoothPaste', tag: 'Copiar frame / pegar imagen',
    body: 'Copia el fotograma actual al portapapeles del sistema, o pega una imagen del portapapeles como una capa nueva.',
    list: ['Copia el frame de la comp al portapapeles', 'Pega imágenes del portapapeles como capa', 'Panel adaptable a cualquier zona de After Effects'],
  },
  smooth3d: {
    num: '15', name: 'Smooth3D', tag: 'Carruseles y orbes 3D animados',
    body: 'Genera composiciones 3D animadas en un clic: carruseles, orbes, slides y muros de tarjetas, con vista previa en vivo y todo controlable despues desde un nulo.',
    list: ['11 distribuciones: circulo, slide, helice, esfera, muro, tunel y mas', 'Un nulo con deslizadores: centra el slot que quieras, radio, giro y camara', 'Auto-rellena los slots con una carpeta de imagenes o videos'],
  },
};

/* ==========================================================
   TIENDA — precios y enlaces de Ko-fi
   ----------------------------------------------------------
   👉 EDITA AQUÍ cuando tengas tu Ko-fi y los productos creados:
   - kofiShop: tu tienda general (se usa si un panel no tiene 'url').
   - currency: símbolo de moneda.
   - family.url / panels.<id>.url: enlace directo del producto en Ko-fi
     (ej. https://ko-fi.com/s/xxxxxxxx). Déjalo '' para usar la tienda general.
   - price: número; cámbialos a tu gusto.
   ========================================================== */
const STORE = {
  kofiShop: 'https://ko-fi.com/TU_USUARIO/shop',
  // Descuento EXTRA sobre el precio ya rebajado. Poner 0 apaga toda la
  // carteleria de la promo de una vez (banda, insignias y 'precio normal').
  // OJO: los precios de Ko-fi tienen que coincidir con lo que se muestra.
  extraOff: 0.20,
  // Cuando la promo caduca se apaga SOLA: vuelven los precios normales y
  // desaparece la cartelería. Así no queda un '20% EXTRA' colgado meses.
  promoEnds: '2026-08-24T23:59:59',
  currency: '$',
  // Paquetes acumulativos (cada uno incluye los paneles del anterior).
  // 👉 EDITA precios y pega la 'url' del producto en Ko-fi cuando lo tengas.
  tiers: [
    {
      id: 'starter', name: 'Starter', price: 30, originalPrice: 45,
      tagline: 'Lo esencial para empezar a animar',
      panels: ['flow', 'anchor', 'translator'],
      url: 'https://ko-fi.com/s/d3a82513cf',
    },
    {
      id: 'pro', name: 'Pro', price: 50, originalPrice: 75, popular: true,
      tagline: 'El flujo completo del motion designer',
      panels: ['flow', 'anchor', 'translator', 'typo', 'fx', 'comp', 'scripts'],
      url: 'https://ko-fi.com/s/11bb63c8cd',
    },
    {
      id: 'studio', name: 'Studio', price: 70, originalPrice: 110,
      tagline: 'Todo SmoothMotion + cada panel nuevo que saquemos',
      panels: ['flow', 'text', 'anchor', 'typo', 'fx', 'comp', 'scripts', 'color', 'align', 'guides', 'export', 'explorer', 'translator', 'paste', 'smooth3d', 'smoothtransition'],
      allAndUpdates: true,
      url: 'https://ko-fi.com/s/9811ac8619',
    },
  ],
};
// Precio final con el descuento extra ya aplicado (redondeado hacia abajo).
// ¿Sigue viva la promo? Si no hay fecha, dura para siempre.
function promoViva() {
  if (!STORE.extraOff) return false;
  if (!STORE.promoEnds) return true;
  var fin = new Date(STORE.promoEnds).getTime();
  return isFinite(fin) ? (Date.now() < fin) : true;
}
function finalPrice(t) {
  var off = promoViva() ? STORE.extraOff : 0;
  return off > 0 ? Math.floor(t.price * (1 - off)) : t.price;
}
function offPct() { return Math.round((STORE.extraOff || 0) * 100); }
function storeUrl(u) { return (u && u.trim()) ? u.trim() : STORE.kofiShop; }
// Paquete más barato que incluye un panel dado
function tierForPanel(id) {
  return STORE.tiers.find((t) => t.panels.indexOf(id) !== -1) || null;
}

(function () {
  const frame = document.getElementById('pgFrame');
  const loader = document.getElementById('pgLoader');
  const titleEl = document.getElementById('pgTitle');
  const chips = [...document.querySelectorAll('.pg-chip')];
  if (!frame || chips.length === 0) return;

  const dNum = document.getElementById('pgDescNum');
  const dTitle = document.getElementById('pgDescTitle');
  const dTag = document.getElementById('pgDescTag');
  const dBody = document.getElementById('pgDescBody');
  const dList = document.getElementById('pgDescList');
  const dPrice = document.getElementById('pgPrice');
  const dBuy = document.getElementById('pgBuy');
  const dTier = document.getElementById('pgTier');

  let loaded = false;

  function showLoader() { loader && loader.classList.remove('hidden'); }
  function hideLoader() { loader && loader.classList.add('hidden'); }

  // El panel dibuja con requestAnimationFrame; damos un pequeño margen
  // tras 'load' para que pinte antes de ocultar el loader.
  frame.addEventListener('load', () => {
    if (frame.getAttribute('src')) setTimeout(hideLoader, 250);
  });

  function updateDesc(id) {
    const info = PANEL_INFO[id];
    if (!info) return;
    dNum.textContent = info.num;
    dTitle.textContent = info.name;
    dTag.textContent = info.tag;
    dBody.textContent = info.body;
    dList.innerHTML = info.list.map((li) => '<li>' + li + '</li>').join('');
    if (dPrice) {
      const tier = tierForPanel(id);
      dPrice.textContent = tier ? 'Desde ' + STORE.currency + finalPrice(tier) : '';
      if (dTier) dTier.textContent = tier ? 'Incluido en el paquete ' + tier.name : '';
    }
  }

  function select(chip) {
    chips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    titleEl.textContent = chip.textContent.trim();
    updateDesc(chip.getAttribute('data-id'));
    showLoader();
    frame.setAttribute('src', chip.getAttribute('data-src'));
  }

  // Descripción inicial (sin cargar aún el iframe)
  updateDesc((chips.find((c) => c.classList.contains('active')) || chips[0]).getAttribute('data-id'));

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      if (chip.classList.contains('active') && loaded) return;
      loaded = true;
      select(chip);
    });
  });

  // Carga diferida: solo montamos el primer panel cuando el playground
  // entra en pantalla, para no penalizar la carga inicial de la web.
  const pgObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !loaded) {
          loaded = true;
          const active = chips.find((c) => c.classList.contains('active')) || chips[0];
          select(active);
          pgObserver.disconnect();
        }
      });
    },
    { threshold: 0.01, rootMargin: '300px 0px' }
  );
  pgObserver.observe(document.getElementById('pgWindow'));
})();

/* ==========================================
   Extras — conteo de stats + scrollspy nav
   ========================================== */
(function () {
  // Conteo animado de las cifras del hero (11, 100+, 1)
  const nums = [...document.querySelectorAll('.hero-stats .stat strong')];
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const raw = el.textContent.trim();
      const target = parseInt(raw, 10);
      // Cifras sin numero (p. ej. "∞") se dejan tal cual: si no, parseInt da NaN
      // y se pintaba un "0" pegado al simbolo.
      if (!isFinite(target)) { countObs.unobserve(el); return; }
      const suffix = raw.replace(/[0-9]/g, '');
      const dur = 900;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countObs.unobserve(el);
    });
  }, { threshold: 0.6 });
  nums.forEach((n) => countObs.observe(n));

  // Scrollspy: resalta el enlace del nav de la sección visible
  const links = [...document.querySelectorAll('.nav-links a:not(.btn)')];
  const map = {};
  links.forEach((a) => {
    const id = (a.getAttribute('href') || '').replace('#', '');
    if (id) map[id] = a;
  });
  const sections = Object.keys(map)
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.remove('active'));
      const a = map[e.target.id];
      if (a) a.classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));
})();

/* ==========================================
   Modal — Manual de usuario (sin salir del sitio)
   ========================================== */
(function () {
  const modal = document.getElementById('manualModal');
  const openBtn = document.getElementById('openManual');
  const closeBtn = document.getElementById('closeManual');
  const frame = document.getElementById('manualFrame');
  const loader = document.getElementById('manualLoader');
  if (!modal || !openBtn || !frame) return;

  const SRC = 'manual/manual-de-usuario.html';
  let loaded = false;

  frame.addEventListener('load', () => {
    if (frame.getAttribute('src')) loader && loader.classList.add('hidden');
  });

  function open() {
    if (!loaded) { loaded = true; loader && loader.classList.remove('hidden'); frame.setAttribute('src', SRC); }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }
  function close() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  openBtn.addEventListener('click', open);
  closeBtn && closeBtn.addEventListener('click', close);
  modal.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) close();
  });
})();

/* ==========================================
   Precios — paquetes (Starter / Pro / Studio) vía Ko-fi
   ========================================== */
(function () {
  const grid = document.getElementById('tiersGrid');
  if (!grid) return;
  const name = (id) => (PANEL_INFO[id] || {}).name || id;

  grid.innerHTML = STORE.tiers.map((t, i) => {
    const prev = STORE.tiers[i - 1];
    const newPanels = prev ? t.panels.filter((p) => prev.panels.indexOf(p) === -1) : t.panels;

    const items = [];
    if (prev) items.push('<li class="tier-inherit">Todo lo de ' + prev.name + '</li>');
    newPanels.forEach((p) => items.push('<li>' + name(p) + '</li>'));
    if (t.allAndUpdates) items.push('<li class="tier-extra">Actualizaciones futuras</li>');

    return '' +
      '<article class="tier-card' + (t.popular ? ' popular' : '') + '">' +
        (t.popular ? '<span class="tier-badge">Más popular</span>' : '') +
        '<h3 class="tier-name">' + t.name + '</h3>' +
        '<p class="tier-tagline">' + t.tagline + '</p>' +
        (promoViva() ? '<span class="tier-off">-' + offPct() + '% EXTRA</span>' : '') +
        '<div class="tier-price">' +
          (t.originalPrice ? '<span class="tier-original-price">' + STORE.currency + t.originalPrice + '</span>' : '') +
          STORE.currency + finalPrice(t) +
          '<span class="tier-per">/ pago único</span></div>' +
        (promoViva() ? '<div class="tier-was">Precio normal ' + STORE.currency + t.price + '</div>' : '') +
        '<div class="tier-count">' + t.panels.length + ' paneles' + (t.allAndUpdates ? ' · todo' : '') + '</div>' +
        '<a class="btn ' + (t.popular ? 'btn-primary' : 'btn-ghost') + ' tier-buy" href="' +
          storeUrl(t.url) + '" target="_blank" rel="noopener">Comprar ' + t.name + '</a>' +
        '<ul class="tier-list">' + items.join('') + '</ul>' +
      '</article>';
  }).join('');
})();


/* ==========================================================
   CONTADOR DE LA OFERTA
   Se actualiza cada segundo. Cuando llega a cero esconde la banda y recarga
   los precios, para que nadie vea una oferta que ya no existe.
   ========================================================== */
(function () {
  var banda = document.getElementById('promoBanner');
  var caja  = document.getElementById('promoCount');
  if (!banda || !caja) return;

  if (!promoViva()) { banda.style.display = 'none'; return; }

  var fin = new Date(STORE.promoEnds).getTime();
  var CAMPOS = [
    { k: 'd', es: 'días',    en: 'days' },
    { k: 'h', es: 'horas',   en: 'hrs' },
    { k: 'm', es: 'min',     en: 'min' },
    { k: 's', es: 'seg',     en: 'sec' }
  ];

  function dosDigitos(n) { return (n < 10 ? '0' : '') + n; }

  function pintar() {
    var falta = fin - Date.now();
    if (falta <= 0) {
      banda.style.display = 'none';
      // Los precios vuelven a los normales sin recargar la página.
      try { if (window.renderTiers) window.renderTiers(); } catch (e) {}
      clearInterval(timer);
      return;
    }
    var seg = Math.floor(falta / 1000);
    var v = {
      d: Math.floor(seg / 86400),
      h: Math.floor(seg % 86400 / 3600),
      m: Math.floor(seg % 3600 / 60),
      s: seg % 60
    };
    var en = (document.documentElement.lang === 'en');
    caja.innerHTML = CAMPOS.map(function (c) {
      return '<span class="cd-box"><b>' + dosDigitos(v[c.k]) + '</b>' +
             '<i>' + (en ? c.en : c.es) + '</i></span>';
    }).join('<span class="cd-sep">:</span>');
  }

  pintar();
  var timer = setInterval(pintar, 1000);
})();


/* ==========================================================
   VÍDEOS DE LA COMUNIDAD
   ----------------------------------------------------------
   👉 AQUÍ SE AÑADEN LOS VÍDEOS. Uno por entrada:

     id     : el número del vídeo. Está en su propia URL:
              tiktok.com/@quien/video/ESTE_NUMERO
     title  : el título que se ve en la tarjeta (se puede acortar el original).
     author : el @ de quien lo hizo, sin la arroba.
     url    : enlace a su perfil.
     thumb  : la portada, en 'img/videos/…'.
     net    : 'TikTok' de momento; es solo la etiquetita de la esquina.

   ⚠️ La portada hay que GUARDARLA LOCAL. La URL que devuelve TikTok va firmada
   y caduca a los pocos días: si se enlaza directa, la tarjeta se queda en gris.
   Se saca de https://www.tiktok.com/oembed?url=<url del video>

   El reproductor NO se carga hasta que alguien hace clic: la tarjeta es una
   imagen normal y recién ahí se monta el iframe de TikTok. Así la portada
   entra al instante y la página no arrastra el peso de TikTok en cada visita.

   El orden de aquí es el orden en que salen en la web.
   ========================================================== */
const VIDEOS = [
  {
    id: '7674915881448721685',
    title: 'Encontré el mejor plugin para After Effects',
    author: 'ubray',
    url: 'https://www.tiktok.com/@ubrayshit',
    thumb: 'img/videos/ubray-tiktok.jpg',
    net: 'TikTok',
  },
];

(function () {
  const grid = document.getElementById('videosGrid');
  if (!grid) return;

  function esc(t) {
    return String(t == null ? '' : t)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Sin vídeos cargados no se deja la sección vacía: se esconde entera.
  if (!VIDEOS.length) {
    const sec = grid.closest('.section');
    if (sec) sec.style.display = 'none';
    return;
  }

  // Con un solo vídeo la rejilla se centra en vez de quedar pegada a la
  // izquierda con un hueco enorme al lado.
  grid.classList.toggle('is-solo', VIDEOS.length === 1);

  grid.innerHTML = VIDEOS.map(function (v) {
    return '' +
      '<article class="vid reveal">' +
        '<button type="button" class="vid-thumb" data-id="' + esc(v.id) + '" ' +
                'aria-label="Reproducir: ' + esc(v.title) + '">' +
          '<img src="' + esc(v.thumb) + '" alt="" loading="lazy" decoding="async">' +
          '<span class="vid-net" data-no-i18n>' + esc(v.net || 'TikTok') + '</span>' +
          '<span class="vid-play" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>' +
          '</span>' +
        '</button>' +
        '<div class="vid-meta">' +
          '<b class="vid-title">' + esc(v.title) + '</b>' +
          '<a class="vid-author" data-no-i18n href="' + esc(v.url) + '" ' +
             'target="_blank" rel="noopener">@' + esc(v.author) + '</a>' +
        '</div>' +
      '</article>';
  }).join('');

  // Clic → se cambia la portada por el reproductor de TikTok.
  grid.addEventListener('click', function (ev) {
    const btn = ev.target.closest ? ev.target.closest('.vid-thumb') : null;
    if (!btn) return;

    const id = btn.getAttribute('data-id');
    const marco = document.createElement('div');
    marco.className = 'vid-frame';
    marco.innerHTML =
      '<iframe src="https://www.tiktok.com/embed/v2/' + encodeURIComponent(id) + '" ' +
              'title="TikTok" frameborder="0" allowfullscreen ' +
              'allow="autoplay; encrypted-media; picture-in-picture; fullscreen" ' +
              'referrerpolicy="strict-origin-when-cross-origin" scrolling="no"></iframe>';
    btn.parentNode.replaceChild(marco, btn);
  });

  // Igual que en las opiniones: el observador de .reveal ya paso de largo
  // cuando estas tarjetas todavia no existian, asi que se les pone .visible
  // a mano para que la transicion se vea.
  grid.querySelectorAll('.vid').forEach(function (el, i) {
    setTimeout(function () { el.classList.add('visible'); }, 60 + i * 70);
  });
})();


/* ==========================================================
   OPINIONES DE LA COMUNIDAD
   ----------------------------------------------------------
   👉 AQUÍ SE AÑADEN LOS MENSAJES. Uno por entrada:

     name : cómo firma la persona (su nick del Discord).
     rol  : opcional, lo que hace ("Editor de video", "Motion designer"…).
            Si se deja vacío no se muestra la línea.
     text : SU MENSAJE TAL CUAL. No se corrige ni se recorta: es lo que le da
            credibilidad. Si es muy largo, la tarjeta crece y ya.
     photo: ruta a su foto, p. ej. 'img/voices/nombre.jpg'. Si se deja vacío
            se dibuja un avatar con sus iniciales y un color sacado del propio
            nombre — siempre el mismo para la misma persona.

   El orden de aquí es el orden en que salen en la web.
   ========================================================== */
const VOICES = [
  {
    "name": "Strike",
    "rol": "",
    "text": "La verdad me sorprendió bastante lo completo que es SmoothMotion. Pensaba que sería el típico plugin que terminas usando para dos o tres cosas, pero tiene un montón de herramientas que realmente uso a diario con After. Lo recomiendo porque tiene Curvas, animaciones de texto, efectos, herramientas para organizar capas, color, alineación, transiciones, etc. Son cosas que normalmente tendría repartidas entre varios scripts o plugins.",
    "photo": "img/voices/strike.png"
  },
  {
    "name": "Zarking Play",
    "rol": "",
    "text": "El apartado de smooth text y smooth typo son mis favoritas y a mi opinión las mas rotas de todos los paneles. Curves es muy intuitivo el uso de dicho panel. Smooth tools tiene muchos apartados muy útiles. El nuevo smooth 3d sin duda fue un buen movimiento de parte del creador, me ahorró el tema de realizarlo manual ya que la mayoría de tutos que buscaba no eran muy eficientes. Sin duda alguna de los mejores plugins para after.",
    "photo": "img/voices/zarking.png"
  },
  {
    "name": "Klim | lv",
    "rol": "",
    "text": "Smoothmotion lo vi como una opcion muy viable y amigable a la mayoria de problemas que presentaba dia a dia editando. Confie en este gran proyecto y con cada actualizacion me sorprendo mas y admiro la dedicacion de BlackBull. Es un producto muy completo que reemplazo todos mis plugins pagando solo por uno. Ademas de la comunidad que se esta formando",
    "photo": "img/voices/klim.png"
  },
  {
    "name": "Playera",
    "rol": "",
    "text": "SmoothMotion a pesar de su gran cantidad de funciones, al menos una ves en la vida tendrás que usar TODAS las funciones que ofrece por que está diseñado para cualquier tipo de situación no importa que tan complejo sea, y constantemente sacan updates mejores que las anteriores",
    "photo": "img/voices/playera.png"
  },
  {
    "name": "Clover",
    "rol": "",
    "text": "El plugin es muy bueno, ahorra tiempo, es util, consolida muchas funciones en un solo plugin, una oferta y plugin realmente util y tentador, lo recomiendo. Hay detallitos como que se enfocan mucho en agregar funciones, cuando hay cosas por estabilizar o testear mas rigurosamente, pero eso con el tiempo y entre mas gente lo compre, se iran descubriendo y arreglando.",
    "photo": "img/voices/clover.png"
  },
  {
    "name": "Mr_Oslo",
    "rol": "",
    "text": "la verdad lo recomiendo para hacer lyrics  o cosas en 3d con animaciones y aprendes a como usar cada a partado es super intuitivo,  y gracias al plugin puedo tener 5 novias 😄",
    "photo": "img/voices/mr_oslo.png"
  }
];

(function () {
  const grid = document.getElementById('voicesGrid');
  if (!grid) return;
  if (!VOICES.length) { grid.closest('section').style.display = 'none'; return; }

  // Color estable a partir del nombre: la misma persona siempre igual.
  function tono(nombre) {
    let h = 0;
    for (let i = 0; i < nombre.length; i++) h = (h * 31 + nombre.charCodeAt(i)) % 3600;
    // Se separa el resultado: si no, dos nombres parecidos ("Ana 1" y "Ana 2")
    // salian practicamente del mismo color.
    return (h * 47) % 360;
  }
  function iniciales(nombre) {
    const p = nombre.trim().split(/\s+/);
    return ((p[0] || '')[0] + (p.length > 1 ? (p[p.length - 1] || '')[0] : '')).toUpperCase();
  }
  function esc(t) {
    return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  grid.innerHTML = VOICES.map((v) => {
    const h = tono(v.name);
    const avatar = v.photo
      ? '<img class="voice-pic" src="' + esc(v.photo) + '" alt="" loading="lazy" ' +
        'onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),' +
        '{className:\'voice-pic voice-ini\',textContent:\'' + esc(iniciales(v.name)) + '\',' +
        'style:\'background:hsl(' + h + ' 55% 42%)\'}))">'
      : '<span class="voice-pic voice-ini" style="background:hsl(' + h + ' 55% 42%)">' +
        esc(iniciales(v.name)) + '</span>';

    return '' +
      '<figure class="voice reveal">' +
        '<blockquote class="voice-text">' + esc(v.text) + '</blockquote>' +
        '<span class="voice-tr">Traducido del español</span>' +
        '<figcaption class="voice-who">' +
          avatar +
          '<span class="voice-meta">' +
            '<b>' + esc(v.name) + '</b>' +
            (v.rol ? '<i>' + esc(v.rol) + '</i>' : '') +
          '</span>' +
        '</figcaption>' +
      '</figure>';
  }).join('');

  // El observador de .reveal ya corrio cuando estas tarjetas no existian, asi
  // que nunca les pondria la clase .visible y se quedarian en opacity 0. Se
  // les pone a mano en el siguiente frame, para que la transicion se vea.
  // setTimeout y no requestAnimationFrame: si la pestaña esta en segundo plano
  // rAF no dispara ni un fotograma y las tarjetas se quedarian invisibles.
  grid.querySelectorAll('.voice').forEach(function (el, i) {
    setTimeout(function () { el.classList.add('visible'); }, 60 + i * 70);
  });
})();


/* ==========================================================
   PORTALES DE WEBS AMIGAS (DowP y LuckyTools)
   ----------------------------------------------------------
   El botón de cada amigo (y su pestaña del menú) no llevan a una sección:
   abren un "mundo" a pantalla completa con el estilo de su web.

   createPortal() es el motor común: historial, foco, bloqueo de la página y
   el orden de la transición. Lo propio de cada amigo son sus dos ondas:
     cover(x, y) -> tapa la página saliendo desde el botón pulsado
     reveal()    -> destapa SmoothMotion al volver
   y lo que haga su CSS con .is-on (encender) e .is-off (apagar).

   #dowp o #luckytools en la URL abren su portal directo; Atrás del navegador
   o Esc vuelven. Con "reducir movimiento" todo queda en un fundido corto.
   ========================================================== */
(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ── Canvas a pantalla completa para las ondas ─────────────────────────
     paint(ctx, t, w, h) dibuja el instante t (ms). El primer fotograma se
     pinta en el acto, así al volver la página queda tapada antes de esconder
     el portal. La promesa devuelve el canvas: quien llama decide cuándo
     quitarlo. */
  function runWave(duration, paint) {
    const w = window.innerWidth, h = window.innerHeight;
    const cv = document.createElement('canvas');
    cv.className = 'portal-wave';
    cv.setAttribute('aria-hidden', 'true');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.ceil(w * dpr);
    cv.height = Math.ceil(h * dpr);
    const ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr);
    document.body.appendChild(cv);

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      paint(ctx, t, w, h);
    }

    draw(0);
    return new Promise((resolve) => {
      let done = false;
      function finish() {
        if (done) return;
        done = true;
        draw(duration);
        resolve(cv);
      }
      // Pestaña en segundo plano: requestAnimationFrame no corre, se salta la onda.
      if (document.hidden) { finish(); return; }
      // Seguro: con la ventana tapada el navegador puede decir que es visible y
      // aun así no dar fotogramas. Sin esto la página se quedaría bajo el canvas.
      setTimeout(finish, duration + 300);
      const t0 = performance.now();
      requestAnimationFrame(function frame(now) {
        if (done) return;
        const t = Math.max(0, now - t0);
        if (t >= duration) { finish(); return; }
        draw(t);
        requestAnimationFrame(frame);
      });
    });
  }

  // Distancia del punto a la esquina más lejana: lo que hay que llegar a tapar.
  function reach(x, y, w, h) {
    return Math.max(Math.hypot(x, y), Math.hypot(w - x, y),
                    Math.hypot(x, h - y), Math.hypot(w - x, h - y));
  }

  /* ── DowP: onda de píxeles ─────────────────────────────────────────────
     'cover':  los bloques salen desde (x, y) y dejan la pantalla a oscuras.
     'reveal': la pantalla empieza tapada y los bloques se van destapando.
     Cada bloque crece o se encoge en dos saltos, para que se vea pixelado. */
  function pixelWave(x, y, mode, palette, dark, duration) {
    const w = window.innerWidth, h = window.innerHeight;
    const size = Math.max(28, Math.round(Math.min(w, h) / 16));
    const cols = Math.ceil(w / size), rows = Math.ceil(h / size);
    const far = reach(x, y, w, h);
    const life = duration * 0.3;        // lo que tarda cada bloque
    const spread = duration - life;     // reparto de las salidas según la distancia
    const blocks = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const d = Math.hypot(c * size + size / 2 - x, r * size + size / 2 - y) / far;
        blocks.push({
          x: c * size,
          y: r * size,
          at: spread * Math.min(1, d * 0.85 + Math.random() * 0.15),
          color: palette[(Math.random() * palette.length) | 0],
        });
      }
    }

    return runWave(duration, (ctx, t) => {
      for (const b of blocks) {
        const p = (t - b.at) / life;    // progreso de este bloque, 0..1
        let fill, s = size;
        if (mode === 'cover') {
          if (p <= 0) continue;
          if (p < 0.5) { fill = b.color; if (p < 0.25) s = size / 2; }
          else fill = dark;
        } else {
          if (p <= 0) fill = dark;
          else if (p < 0.5) fill = b.color;
          else if (p < 0.75) { fill = b.color; s = size / 2; }
          else continue;
        }
        const o = (size - s) / 2;
        ctx.fillStyle = fill;
        ctx.fillRect(b.x + o, b.y + o, s, s);
      }
    });
  }

  /* ── LuckyTools: trébol ────────────────────────────────────────────────
     Cuatro hojas (corazones con la punta en el centro) de radio 1. Entre hoja
     y hoja quedan huecos que no se cierran por mucho que crezca, así que del
     centro sale además un disco que los va llenando al final. */
  const CLOVER = (function () {
    const leaf = new Path2D('M0 0 C-.1 -.3 -.5 -.42 -.5 -.72 C-.5 -.9 -.38 -1 -.25 -1 ' +
      'C-.12 -1 -.02 -.92 0 -.8 C.02 -.92 .12 -1 .25 -1 C.38 -1 .5 -.9 .5 -.72 C.5 -.42 .1 -.3 0 0 Z');
    const all = new Path2D();
    [45, 135, 225, 315].forEach((deg) => all.addPath(leaf, new DOMMatrix().rotate(deg)));
    return all;
  })();

  const clamp01 = (n) => Math.max(0, Math.min(1, n));
  const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const easeOut = (p) => 1 - Math.pow(1 - p, 3);
  const backOut = (p) => 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2);

  function drawClover(ctx, x, y, size, angle, disc) {
    if (size <= 0) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(size, size);
    ctx.fill(CLOVER);
    if (disc > 0) {
      ctx.beginPath();
      ctx.arc(0, 0, disc, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /* El trébol brota del botón con un rebote y después florece hasta taparlo
     todo: naranja, morado y negro, uno detrás de otro. Delante van saltando
     trebolitos sueltos. */
  function cloverCover(x, y, duration) {
    const far = reach(x, y, window.innerWidth, window.innerHeight);
    const bud = Math.min(110, far * 0.16);   // tamaño del brote, antes de florecer
    const layers = [
      { color: '#ff9d00', at: 0,    turn: -1.9 },
      { color: '#7c6ff7', at: 0.13, turn: -2.5 },
      { color: '#0b0b0b', at: 0.24, turn: -3.1 },
    ];
    const bits = Array.from({ length: 26 }, (_, i) => ({
      dir: (i / 26) * Math.PI * 2 + Math.random() * 0.4,
      dist: far * (0.25 + Math.random() * 0.6),
      size: 7 + Math.random() * 15,
      spin: (Math.random() - 0.5) * 9,
      at: 0.12 + Math.random() * 0.2,
      color: ['#ff9d00', '#ffad28', '#7c6ff7', '#c2a6ff', '#ffffff'][i % 5],
    }));

    return runWave(duration, (ctx, t) => {
      const p = t / duration;
      for (const l of layers) {
        const q = clamp01((p - l.at) / (1 - 0.24));   // todas tardan lo mismo
        if (q <= 0) continue;
        const pop = bud * backOut(clamp01(q / 0.38));
        const bloom = easeInOut(clamp01((q - 0.3) / 0.7));
        const size = pop + (far * 1.03 - bud) * bloom;
        ctx.fillStyle = l.color;
        drawClover(ctx, x, y, size, l.turn * (1 - easeOut(q)), bloom > 0.4 ? (bloom - 0.4) / 0.6 : 0);
      }
      for (const b of bits) {
        const q = clamp01((p - b.at) / 0.6);
        if (q <= 0 || q >= 1) continue;
        const d = b.dist * easeOut(q);
        ctx.globalAlpha = 1 - q * q;
        ctx.fillStyle = b.color;
        drawClover(ctx, x + Math.cos(b.dir) * d, y + Math.sin(b.dir) * d + q * q * 40,
                   b.size * (1 - q * 0.4), b.spin * q, 0);
      }
      ctx.globalAlpha = 1;
    });
  }

  // La vuelta: un hueco con forma de trébol, ribeteado en el azul de
  // SmoothMotion, se abre en el centro y destapa la página.
  function cloverReveal(duration) {
    const x = window.innerWidth / 2, y = window.innerHeight / 2;
    const far = reach(x, y, window.innerWidth, window.innerHeight);
    const rings = [
      { color: '#1d4ed8', lead: 0.16 },
      { color: '#3b82f6', lead: 0.10 },
      { color: '#38bdf8', lead: 0.045 },
    ];
    return runWave(duration, (ctx, t, w, h) => {
      const p = t / duration;
      ctx.fillStyle = '#0b0b0b';
      ctx.fillRect(0, 0, w, h);
      const shape = (q) => {
        const g = easeInOut(clamp01(q));
        drawClover(ctx, x, y, far * 1.03 * g, 2.2 * (1 - easeOut(clamp01(q))), g > 0.35 ? (g - 0.35) / 0.65 : 0);
      };
      for (const r of rings) {
        ctx.fillStyle = r.color;
        shape(p + r.lead * Math.min(1, p * 4));
      }
      ctx.globalCompositeOperation = 'destination-out';
      shape(p);
      ctx.globalCompositeOperation = 'source-over';
    });
  }

  /* ── Bloqueo de la página ──────────────────────────────────────────────
     Mientras haya un portal abierto, lo de atrás no se desplaza ni recibe foco
     (inert), así el teclado y los lectores de pantalla se quedan dentro. */
  const shown = new Set();
  function syncPage() {
    const on = shown.size > 0;
    document.body.classList.toggle('modal-open', on);
    for (const el of document.body.children) {
      if (el.tagName === 'SCRIPT' || el.classList.contains('portal-wave')) continue;
      if (on && !shown.has(el)) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    }
  }

  function centerOf(el) {
    const r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null;
    if (r && r.width && r.bottom > 0 && r.top < window.innerHeight) {
      return [r.left + r.width / 2, r.top + r.height / 2];
    }
    return [window.innerWidth / 2, window.innerHeight / 2];
  }

  /* ── Motor común ───────────────────────────────────────────────────────
     cfg: id, hash, images (se bajan al apuntar al botón), enterMs / exitMs (lo
     que duran .is-on e .is-off en el CSS), cover, reveal y dropCover. */
  function createPortal(cfg) {
    const portal = document.getElementById(cfg.id);
    if (!portal) return;

    const HASH = cfg.hash;
    const OPENERS = '[data-portal-open="' + HASH.slice(1) + '"], a[href="' + HASH + '"]';
    const screenEl = portal.querySelector('[data-portal-screen]');
    const backBtn = portal.querySelector('[data-portal-close]');

    let state = 'closed';      // closed | opening | open | closing
    let want = 'closed';       // lo último que pidió el visitante (botones o Atrás/Adelante)
    let opener = null;         // a quién devolverle el foco al volver
    let pushed = false;        // ¿el # del historial lo puso este script?
    let preloaded = false;

    // Las capturas pesan: solo se bajan cuando alguien apunta al botón.
    function preload() {
      if (preloaded) return;
      preloaded = true;
      (cfg.images || []).forEach((src) => { new Image().src = src; });
    }

    async function open(from, instant) {
      if (state !== 'closed') return;
      state = 'opening';
      opener = from || null;
      preload();
      const calm = reduced.matches;

      let cv = null;
      if (!calm && !instant) {
        const [x, y] = centerOf(from);
        if (from) {
          from.classList.add('is-launching');
          await wait(160);              // deja ver el gesto del botón antes de la onda
        }
        cv = await cfg.cover(x, y);
        if (from) from.classList.remove('is-launching');
      }

      shown.add(portal);
      syncPage();
      portal.hidden = false;
      portal.classList.add(calm ? 'is-fade-in' : 'is-on');
      screenEl.scrollTop = 0;
      if (cv) cfg.dropCover(cv);

      await wait(calm ? 200 : cfg.enterMs);
      state = 'open';
      if (backBtn) backBtn.focus({ preventScroll: true });
      // Si pidieron volver mientras se abría, se cierra ya.
      if (want === 'closed') close();
    }

    async function close() {
      if (state !== 'open') return;
      state = 'closing';
      const calm = reduced.matches;
      portal.classList.remove('is-on', 'is-fade-in');
      portal.classList.add(calm ? 'is-fade-out' : 'is-off');
      await wait(calm ? 180 : cfg.exitMs);

      // reveal() deja la pantalla tapada en el acto: se esconde el portal y se
      // suelta la página por debajo sin que se note el cambio.
      const wave = calm ? null : cfg.reveal();
      portal.hidden = true;
      portal.classList.remove('is-off', 'is-fade-out');
      shown.delete(portal);
      syncPage();
      if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
      if (wave) (await wave).remove();

      state = 'closed';
      // Si le dieron a Adelante mientras se cerraba, se vuelve a abrir.
      if (want === 'open') { open(null, true); return; }
      // Si el navegador no quiso sacar el # del historial, se limpia la URL
      // para que al recargar no se abra el portal solo.
      if (location.hash === HASH) history.replaceState(null, '', location.pathname + location.search);
    }

    // El # va al historial: así el botón Atrás del navegador (o del móvil)
    // vuelve a SmoothMotion en vez de sacar al visitante de la web.
    function requestOpen(from) {
      if (state !== 'closed') return;
      want = 'open';
      if (location.hash !== HASH) {
        history.pushState({ portal: HASH }, '', HASH);
        pushed = true;
      }
      open(from);
    }

    // Cierra siempre en el acto. Lo del historial es aparte: si el # lo puso
    // este script se deshace con back() (así Atrás no se queda "vacío"); el
    // navegador puede ignorarlo, y no pasa nada porque close() ya está en marcha.
    function requestClose() {
      if (state !== 'open') return;
      want = 'closed';
      if (pushed && history.state && history.state.portal === HASH) history.back();
      else history.replaceState(null, '', location.pathname + location.search);
      pushed = false;
      close();
    }

    window.addEventListener('popstate', () => {
      want = location.hash === HASH ? 'open' : 'closed';
      if (want === 'open' && state === 'closed') open(null, true);
      else if (want === 'closed' && state === 'open') close();
    });

    document.addEventListener('click', (e) => {
      const go = e.target.closest(OPENERS);
      if (go) {
        // Ctrl/Cmd/Shift + clic en el enlace: que el navegador haga lo suyo
        // (la pestaña nueva se abre con el portal ya abierto).
        if (go.tagName === 'A' && (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0)) return;
        e.preventDefault();
        requestOpen(go);
        return;
      }
      const back = e.target.closest('[data-portal-close]');
      if (back && portal.contains(back)) {
        e.preventDefault();
        requestClose();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state === 'open') requestClose();
    });

    ['pointerover', 'focusin', 'touchstart'].forEach((type) => {
      document.addEventListener(type, (e) => {
        if (!preloaded && e.target.closest && e.target.closest(OPENERS)) preload();
      }, { passive: true });
    });

    // Enlace directo (getsmoothmotion.com/#dowp): se abre sin la onda.
    if (location.hash === HASH) { want = 'open'; open(null, true); }
  }

  /* ── Los amigos ────────────────────────────────────────────────────── */
  const DOWP_DARK = '#070907';
  createPortal({
    id: 'dowpPortal',
    hash: '#dowp',
    images: ['https://marckdp.github.io/DowP/img/avanzado.png'],
    enterMs: 640,
    exitMs: 440,
    cover: (x, y) => pixelWave(x, y, 'cover', ['#b8e640', '#00b030', '#007828', '#b8e640', '#1e241b'], DOWP_DARK, 760),
    reveal: () => pixelWave(window.innerWidth / 2, window.innerHeight / 2, 'reveal',
                            ['#3b82f6', '#60a5fa', '#1d4ed8', '#38bdf8', '#272d3f'], DOWP_DARK, 700),
    // El portal ya está pintado debajo (negro, con la raya del CRT): fuera la onda.
    dropCover: (cv) => setTimeout(() => cv.remove(), 60),
  });

  createPortal({
    id: 'luckyPortal',
    hash: '#luckytools',
    images: ['https://i.ytimg.com/vi/Ssr-CmC9SNw/hq720.jpg'],
    enterMs: 700,
    exitMs: 340,
    cover: (x, y) => cloverCover(x, y, 980),
    reveal: () => cloverReveal(760),
    // El negro del trébol se desvanece sobre el portal mientras sube el contenido.
    dropCover: (cv) => {
      cv.classList.add('is-fading');
      setTimeout(() => cv.remove(), 420);
    },
  });
})();
