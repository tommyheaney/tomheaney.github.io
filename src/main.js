import '@fontsource-variable/inter-tight';
import '@fontsource-variable/inter';
import './style.css';
import { initCharts } from './charts.js';

/* ------------------------------------------------------------------
   Site settings
   GA4: put your Measurement ID here (e.g. 'G-XXXXXXXXXX') to switch on
   Google Analytics. Left empty, nothing is loaded and no cookies are set.
   See PLACEHOLDERS.md before turning it on (UK rules need a consent banner).
------------------------------------------------------------------- */
const GA4_ID = '';

document.documentElement.classList.add('js');

/* Year */
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

/* Nav border on scroll + current section highlight */
const nav = document.querySelector('.nav');
const onScroll = () => nav && nav.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* Mobile menu */
const toggle = document.querySelector('.nav__toggle');
if (nav && toggle) {
  const close = () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); toggle.firstChild.textContent = 'Menu'; };
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.firstChild.textContent = open ? 'Close' : 'Menu';
  });
  nav.querySelectorAll('.nav__links a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { close(); toggle.focus(); } });
  window.matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) close(); });
}

const navLinks = [...document.querySelectorAll('.nav__links a')];
const sections = navLinks.filter(a => a.getAttribute('href').startsWith('#')).map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window && sections.length) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => { if (a.getAttribute('href').startsWith('#')) a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + e.target.id)); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));
}

/* Reveal on scroll */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add('is-in'));
}

/* Pause the Doccia film for people who prefer less motion */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video[autoplay]').forEach(v => { v.removeAttribute('autoplay'); v.pause(); });
}

/* Render lightbox: any a.zoom opens its full-size image (falls back to a plain link) */
const zooms = document.querySelectorAll('a.zoom');
if (zooms.length && typeof HTMLDialogElement === 'function') {
  const dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.innerHTML = '<button type="button" class="lightbox__close" aria-label="Close">×</button><img alt="" /><p class="lightbox__cap"></p>';
  document.body.append(dlg);
  const big = dlg.querySelector('img');
  const cap = dlg.querySelector('.lightbox__cap');
  zooms.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const thumb = a.querySelector('img');
    big.src = thumb.currentSrc || thumb.src;
    big.alt = thumb.alt;
    cap.textContent = a.closest('figure')?.querySelector('figcaption')?.textContent || '';
    dlg.showModal();
    const full = new Image();
    full.onload = () => { if (dlg.open) big.src = a.href; };
    full.src = a.href;
  }));
  dlg.addEventListener('click', e => { if (e.target !== big) dlg.close(); });
  dlg.addEventListener('close', () => big.removeAttribute('src'));
}

/* Image gallery (Bundle Architect) */
document.querySelectorAll('[data-gallery]').forEach(g => {
  const main = g.querySelector('.gallery__main');
  const buttons = g.querySelectorAll('.gallery__thumbs button');
  buttons.forEach(b => b.addEventListener('click', () => {
    main.src = b.dataset.src;
    main.srcset = b.dataset.srcset;
    main.alt = b.dataset.alt;
    buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  }));
});

/* ------------------------------------------------------------------
   3D sauna viewer. The model files are only downloaded when someone
   asks for them, so the page stays light.
------------------------------------------------------------------- */
const CDN = 'https://cdn.shopify.com/3d/models/o/';
const MODELS = [
  { id: 'ralva-medium', name: 'Ralva Medium', glb: 'cd7a8205295a26a3/Ralva_Medium_-_3D_model.glb' },
  { id: 'ralva-small', name: 'Ralva Small', glb: '3b3b71043b10f11c/Ralva_Small_-_3D_model.glb' },
  { id: 'ralva-large', name: 'Ralva Large', glb: '685ac94addef06d6/Ralva_Large_-_3D_model.glb' },
  { id: 'fjelda-small', name: 'Fjelda Small', glb: '42e504969ef6b36f/FjeldaSmall-3Dmodel.glb' },
  { id: 'fjelda-medium', name: 'Fjelda Medium', glb: '67a59e548b9453b0/FjeldaMedium-3Dmodel.glb' },
  { id: 'fjelda-large', name: 'Fjelda Large', glb: 'a702306f35977c66/FjeldaLarge-3Dmodel.glb' },
  { id: 'valma-small', name: 'Valma Small', glb: '19bc489a5d030b05/ValmaSmall-3Dmodel.glb' },
  { id: 'valma-medium', name: 'Valma Medium', glb: '57cd4c325443a15a/ValmaMedium-3Dmodel.glb' },
  { id: 'valma-large', name: 'Valma Large', glb: '0a948e963bf25c62/ValmaLarge-3Dmodel.glb' },
];

const stage = document.getElementById('viewer-stage');
const poster = document.getElementById('viewer-poster');
const loadBtn = document.getElementById('viewer-load');
const hint = document.getElementById('viewer-hint');
const nameEl = document.getElementById('viewer-name');
const thumbs = document.getElementById('viewer-thumbs');
let current = MODELS[0];
let mv = null;

function setModel(m) {
  current = m;
  nameEl.textContent = m.name;
  poster.src = `/img/3d/${m.id}.webp`;
  poster.alt = `${m.name} sauna 3D model`;
  thumbs.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === m.id)));
  if (mv) {
    mv.poster = `/img/3d/${m.id}.webp`;
    mv.alt = `${m.name} sauna, interactive 3D model`;
    mv.src = CDN + m.glb;
    // start each model from the open front, so you see inside first
    mv.cameraOrbit = '-20deg 78deg auto';
    if (mv.resetTurntableRotation) mv.resetTurntableRotation(0);
    if (mv.jumpCameraToGoal) mv.jumpCameraToGoal();
  }
}

async function load3D() {
  if (mv) return;
  loadBtn.disabled = true;
  loadBtn.textContent = 'Loading 3D…';
  try {
    await import('@google/model-viewer');
    mv = document.createElement('model-viewer');
    mv.setAttribute('camera-controls', '');
    mv.setAttribute('touch-action', 'pan-y');
    mv.setAttribute('auto-rotate', '');
    mv.setAttribute('auto-rotate-delay', '4000');
    mv.setAttribute('rotation-per-second', '12deg');
    mv.setAttribute('shadow-intensity', '0.9');
    mv.setAttribute('shadow-softness', '0.8');
    mv.setAttribute('exposure', '1.05');
    mv.setAttribute('interaction-prompt', 'none');
    mv.setAttribute('camera-orbit', '-20deg 78deg auto');
    mv.setAttribute('loading', 'eager');
    mv.poster = `/img/3d/${current.id}.webp`;
    mv.alt = `${current.name} sauna, interactive 3D model`;
    mv.src = CDN + current.glb;
    mv.addEventListener('load', () => {
      poster.hidden = true;
      loadBtn.hidden = true;
      hint.hidden = false;
    }, { once: true });
    mv.addEventListener('error', () => {
      loadBtn.disabled = false;
      loadBtn.textContent = 'Couldn’t load the model. Try again';
      mv.remove(); mv = null;
    });
    stage.appendChild(mv);
  } catch (err) {
    loadBtn.disabled = false;
    loadBtn.textContent = 'Couldn’t load the model. Try again';
  }
}

if (stage && thumbs) {
  MODELS.forEach(m => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.id = m.id;
    b.setAttribute('aria-pressed', String(m.id === current.id));
    b.innerHTML = `<img src="/img/3d/${m.id}.webp" alt="" width="640" height="640" loading="lazy" /><span>${m.name}</span>`;
    b.addEventListener('click', () => setModel(m));
    li.appendChild(b);
    thumbs.appendChild(li);
  });
  loadBtn.addEventListener('click', load3D);
}

/* Charts */
initCharts();

/* Optional GA4 (off until an ID is set).
   Nothing loads and no cookies are set until a visitor clicks "Allow".
   Their choice is kept in localStorage; "Cookie settings" in the footer reopens it. */
const CONSENT_KEY = 'analytics-consent';

function loadGA4() {
  if (window.gtag) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID, { anonymize_ip: true });
}

function consentBanner() {
  let bar = document.getElementById('consent');
  if (bar) { bar.hidden = false; return; }
  bar = document.createElement('div');
  bar.id = 'consent';
  bar.className = 'consent';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Cookie choice');
  bar.innerHTML = `<p>Can I use Google Analytics cookies to see which parts of this site get read? Nothing is set unless you allow it.</p>
    <div class="consent__btns"><button type="button" class="btn btn--ghost" data-c="no">No thanks</button><button type="button" class="btn" data-c="yes">Allow</button></div>`;
  bar.addEventListener('click', e => {
    const c = e.target.closest('[data-c]')?.dataset.c;
    if (!c) return;
    const was = localStorage.getItem(CONSENT_KEY);
    localStorage.setItem(CONSENT_KEY, c);
    bar.hidden = true;
    if (c === 'yes') loadGA4();
    else if (was === 'yes') location.reload(); // drop an already-loaded tag
  });
  document.body.appendChild(bar);
}

if (GA4_ID) {
  const choice = localStorage.getItem(CONSENT_KEY);
  if (choice === 'yes') loadGA4();
  else if (!choice) consentBanner();
  const settings = document.getElementById('cookie-settings');
  if (settings) {
    settings.hidden = false;
    settings.addEventListener('click', consentBanner);
  }
}
