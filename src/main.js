import 'reveal.js/dist/reveal.css';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/figtree';
import '@fontsource-variable/figtree/wght-italic.css';
import './styles/theme.css';

import Reveal from 'reveal.js';
import RevealNotes from 'reveal.js/plugin/notes/notes.esm.js';
import { createIcons } from 'lucide';
import { usedIcons } from './icons.js';
import { gsap } from 'gsap';

import { treeSVG } from './tree.js';
import apertura from './slides/00-apertura.html?raw';
import raiz from './slides/01-raiz.html?raw';
import tronco from './slides/02-tronco.html?raw';
import fruto from './slides/03-fruto.html?raw';
import preguntas from './slides/04-preguntas.html?raw';
import referencias from './slides/05-referencias.html?raw';

// ——— 1. Montar diapositivas ———
const slidesEl = document.getElementById('slides');
slidesEl.innerHTML = [apertura, raiz, tronco, fruto, preguntas, referencias].join('\n');

// Árboles SVG
document.querySelectorAll('[data-tree]').forEach((el) => {
  const v = el.dataset.tree;
  el.innerHTML = v === 'fruto-only' ? treeSVG('all', { label: false, fruits: false }) : treeSVG(v);
});

// Fondos por parte: de la tierra al cielo
const BACKGROUNDS = {
  apertura: 'linear-gradient(180deg, #e6f0ea 0%, #d9e8dc 100%)',
  raiz: 'radial-gradient(ellipse at 30% 20%, #3b2b20 0%, #2a1f18 55%, #201712 100%)',
  tronco: 'linear-gradient(180deg, #e9eee4 0%, #dfe7d8 100%)',
  fruto: 'linear-gradient(180deg, #dcebf3 0%, #eef4f2 70%, #f4f0df 100%)',
  refs: '#fbfbf8',
  preguntas: 'radial-gradient(ellipse at 50% 35%, #fff6e2 0%, #e6f0ea 60%, #d9e8dc 100%)',
};
const sections = [...slidesEl.children].filter((n) => n.tagName === 'SECTION');
sections.forEach((s) => {
  const part = s.dataset.part || 'apertura';
  s.classList.add(`p-${part}`);
  if (!s.dataset.backgroundGradient && !s.dataset.backgroundColor) {
    const bg = BACKGROUNDS[part];
    if (bg.startsWith('#')) s.dataset.backgroundColor = bg;
    else s.dataset.backgroundGradient = bg;
  }
});

createIcons({ icons: usedIcons, attrs: { 'stroke-width': 1.9, 'aria-hidden': 'true' } });

// ——— 2. Mini-árbol de navegación ———
const PARTS = [
  { id: 'raiz', label: 'Raíz' },
  { id: 'tronco', label: 'Tronco' },
  { id: 'fruto', label: 'Fruto' },
];
const mini = document.getElementById('minitree');
mini.innerHTML =
  `<span class="mt-svg">${treeSVG('all', { label: false })}</span>` +
  PARTS.map((p) => `<button type="button" data-go="${p.id}">${p.label}</button>`).join('');

// ——— 3. Modo de visualización ———
// Pantallas angostas (celular): modo lectura con scroll y texto a tamaño normal.
// Pantallas medianas y grandes: presentación con Reveal (16:9 escalado).
const READER = window.matchMedia('(max-width: 760px)').matches && !/print-pdf/.test(location.search);

const deck = READER
  ? null
  : new Reveal({
      hash: true,
      controls: true,
      controlsTutorial: false,
      progress: true,
      slideNumber: 'c/t',
      center: false,
      width: 1280,
      height: 720,
      margin: 0.03,
      transition: 'fade',
      backgroundTransition: 'fade',
      transitionSpeed: 'default',
      scrollActivationWidth: null,
      // Ritmo para el modo presentador (tecla S): total ≈ 28 min
      defaultTiming: 50,
      plugins: [RevealNotes],
    });

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// ?rapido acelera las animaciones (útil para revisar su estado final)
if (new URLSearchParams(location.search).has('rapido')) gsap.globalTimeline.timeScale(50);
let currentTl = null;

function animateSlide(slide) {
  if (currentTl) {
    currentTl.progress(1).kill();
    currentTl = null;
  }
  if (reduceMotion || !slide) return;

  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
  const anim = slide.dataset.anim;

  if (anim === 'tree' || anim === 'final') {
    const roots = slide.querySelectorAll('.t-roots path');
    if (roots.length) tl.fromTo(roots, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.06 }, 0);
    tl.from(slide.querySelectorAll('.t-trunk'), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.9 }, 0.35);
    tl.from(slide.querySelectorAll('.t-canopy circle'), { scale: 0, transformOrigin: '50% 50%', duration: 0.7, stagger: 0.06, ease: 'back.out(1.6)' }, 0.8);
    tl.from(slide.querySelectorAll('.t-fruit'), { scale: 0, transformOrigin: '50% 50%', duration: 0.5, stagger: 0.1, ease: 'back.out(2.5)' }, 1.3);
    tl.from(slide.querySelectorAll('.divider > div:last-child > *, .cover > div:first-child > *, .closing-quote .quote, .closing-quote .quote-by'), { y: 24, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.2);
  }

  if (anim === 'lifeline') {
    const line = slide.querySelector('.lifeline');
    tl.fromTo(line, { '--grow': 0 }, { '--grow': 1, duration: 2.1, ease: 'power1.inOut' }, 0);
    tl.from(slide.querySelectorAll('.lifeline .dot'), { scale: 0, duration: 0.45, stagger: 0.18, ease: 'back.out(2)' }, 0.1);
    tl.from(slide.querySelectorAll('.lifeline .txt'), { opacity: 0, y: (i) => (i % 2 ? 16 : -16), duration: 0.45, stagger: 0.18 }, 0.25);
  }

  if (anim === 'sessions') {
    tl.from(slide.querySelectorAll('.sessions .num'), { scale: 0, duration: 0.3, stagger: 0.05, ease: 'back.out(2)' });
    tl.from(slide.querySelectorAll('.sessions .phase'), { opacity: 0, y: 20, duration: 0.5, stagger: 0.18 }, 0.4);
    tl.from(slide.querySelectorAll('.sessions .dotcell span'), { scale: 0, duration: 0.25, stagger: 0.05 }, 1.2);
    tl.from(slide.querySelectorAll('.sessions .track'), { scaleX: 0, transformOrigin: 'left', duration: 1 }, 1.4);
  }

  if (anim === 'branch') {
    const branch = slide.querySelector('.ms-branch');
    tl.from(slide.querySelector('.ms-sun-g'), { scale: 0.4, opacity: 0, transformOrigin: '50% 50%', duration: 0.8 }, 0);
    tl.fromTo(branch, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: 'power1.inOut' }, 0.3);
    tl.from(slide.querySelectorAll('.ms-leaf'), { scale: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.35 }, 0.7);
    tl.to(slide.querySelector('.ms-sun-g'), { scale: 1.08, transformOrigin: '50% 50%', duration: 1.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 2.4);
  }

  if (anim === 'fruits') {
    tl.from(slide.querySelectorAll('.mango-btn'), { scale: 0, duration: 0.55, stagger: 0.15, ease: 'back.out(2.2)', clearProps: 'scale' });
  }

  const items = slide.querySelectorAll('.a-in');
  if (items.length) tl.from(items, { opacity: 0, y: 18, duration: 0.5, stagger: 0.07 }, anim ? 0.3 : 0.1);

  currentTl = tl;
}

function updateChrome(slide) {
  const part = slide?.dataset.part || 'apertura';
  document.body.classList.toggle('on-apertura', part === 'apertura');
  mini.querySelector('.tree')?.setAttribute('class', `tree tree--${['raiz', 'tronco', 'fruto'].includes(part) ? part : 'all'}`);
  mini.querySelectorAll('button').forEach((b) => b.setAttribute('aria-current', String(b.dataset.go === part)));
}

function bindMangoes() {
  document.querySelectorAll('.mango-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const stage = btn.closest('section');
      stage.querySelectorAll('.mango-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      stage.querySelectorAll('.fruit-panel').forEach((p) => (p.hidden = p.id !== `obj-${btn.dataset.obj}`));
      if (!reduceMotion) gsap.from(stage.querySelector(`#obj-${btn.dataset.obj}`), { opacity: 0, x: 20, duration: 0.35 });
    });
  });
}

function startPresentation() {
  deck.initialize().then(() => {
    mini.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-go]');
      if (!btn) return;
      const idx = sections.findIndex((s) => s.id === btn.dataset.go);
      if (idx >= 0) deck.slide(idx);
    });
    bindMangoes();
    updateChrome(deck.getCurrentSlide());
    animateSlide(deck.getCurrentSlide());
    deck.on('slidechanged', (e) => {
      updateChrome(e.currentSlide);
      animateSlide(e.currentSlide);
    });
  });
}

function startReader() {
  const root = document.querySelector('.reveal');
  root.classList.replace('reveal', 'reader');
  document.documentElement.classList.add('is-reader');
  document.body.classList.add('is-reader');
  sections.forEach((s) => {
    s.style.background = s.dataset.backgroundGradient || s.dataset.backgroundColor || '';
  });
  bindMangoes();

  mini.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-go]');
    if (btn) document.getElementById(btn.dataset.go)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  // Parte activa y animación al entrar cada sección en pantalla
  const seen = new WeakSet();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        updateChrome(en.target);
        if (!seen.has(en.target)) {
          seen.add(en.target);
          if (!reduceMotion) gsap.from(en.target.querySelectorAll('.a-in'), { opacity: 0, y: 14, duration: 0.45, stagger: 0.06 });
        }
      });
    },
    { rootMargin: '-45% 0px -45% 0px' },
  );
  sections.forEach((s) => io.observe(s));
  if (location.hash) document.getElementById(location.hash.replace(/^#\/?/, ''))?.scrollIntoView();
  else updateChrome(sections[0]);

  // Si la pantalla crece (p. ej. al rotar una tableta), recargar en modo presentación
  window.matchMedia('(max-width: 760px)').addEventListener('change', (e) => {
    if (!e.matches) location.reload();
  });
}

if (READER) startReader();
else startPresentation();
