/* AURA · La brisa perfumada — catálogo, bolsa y pedido por WhatsApp.
   DATOS DE EJEMPLO: nombres de perfume, precios y teléfono hay que cambiarlos por los reales. */

// Número de WhatsApp con prefijo y sin espacios, p. ej. '34600000000'. Vacío = el cliente elige a quién enviarlo.
const WA = '';

const ML = [
  { v: '30 ml', p: 12 },
  { v: '50 ml', p: 18 },
  { v: '100 ml', p: 29 },
];

// Listado de perfumes a granel de AURA (equivalencias). g = grupos en los que sale.
const GRUPOS = [
  { id: 'unisex',   n: 'Unisex' },
  { id: 'el',       n: 'Masculinas' },
  { id: 'ella',     n: 'Femeninas' },
  { id: 'infantil', n: 'Bebé / Infantil' },
];
const LISTA = {
  unisex: ['Baccarat Rouge', 'Bianco Latte', 'Neroli Portofino', 'Yum Pistachio', 'Erba Pura', 'Lost Cherry', 'Maderas Intensas'],
  el: ['One Million', 'Essence Loewe', 'Pure XS', '7 Loewe', 'Eros Versace', 'Le Male J.P.G.', 'Boss Bottled', 'Acqua di Giò', 'Invictus',
    'Angel TM', 'Dolce & Gabbana', 'Zadig & Voltaire', 'Tobacco Vanille Tom Ford', 'Sauvage Dior Elixir', 'Armani Stronger With You',
    'Valentino Born in Roma', 'Aventus Creed', 'Black Lacquer Tom Ford', 'Neroli Portofino'],
  ella: ['Allure Chanel', 'Querlain Paris', 'Omnia Coral (Bvlgari)', 'Omnia Cristal (Bvlgari)', 'Olympéa Rabanne', 'Zadig & Voltaire Women',
    'Flower Kenzo', 'Euphoria CK', 'Lolita Lempicka', 'Burberry Weekend', 'Good Girl CH', 'CH 212', 'Sì Armani', 'Happy Clinique',
    'Prada Paradoxe', 'Lady Million', 'Essence Loewe', 'Yara Rosa', 'Halloween J. del Pozo', 'Narciso Rodriguez', 'Poême Lancôme',
    'Angel Mugler', 'Coco Mademoiselle', 'My Way Armani', 'J’adore Dior', 'Sol de Janeiro', 'La Nuit Trésor Lancôme', 'Issey Miyake',
    'Devotion D&G', 'Light Blue D&G', 'Chanel Nº 5', 'Jean Paul G.', 'Carolina Herrera'],
  infantil: ['Tous Baby', 'Burberry Baby'],
};
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Notas olfativas (aproximadas, del perfume original) · t = tono del frasco: f fresco/transparente, l claro, a ámbar
const NOTAS = {
  'baccarat-rouge':        { f: 'Ámbar floral',      t: 'a', n: ['🌸 Jazmín', '🔥 Azafrán', '🍯 Ámbar'] },
  'bianco-latte':          { f: 'Gourmand',          t: 'l', n: ['🥛 Leche', '🍮 Caramelo', '🍦 Vainilla'] },
  'neroli-portofino':      { f: 'Cítrico',           t: 'f', n: ['🍋 Bergamota', '🌼 Neroli', '🌊 Brisa marina'] },
  'yum-pistachio':         { f: 'Gourmand',          t: 'l', n: ['🥜 Pistacho', '🍦 Helado de vainilla', '🌰 Almendra'] },
  'erba-pura':             { f: 'Afrutado',          t: 'l', n: ['🍑 Fruta jugosa', '🍊 Naranja siciliana', '🤍 Almizcle'] },
  'lost-cherry':           { f: 'Afrutado dulce',    t: 'a', n: ['🍒 Cereza', '🥃 Licor', '🌰 Almendra amarga'] },
  'maderas-intensas':      { f: 'Amaderado',         t: 'a', n: ['🪵 Oud', '🌲 Cedro', '🍂 Pachulí'] },
  'one-million':           { f: 'Especiado',         t: 'a', n: ['🍊 Mandarina', '🌶️ Canela', '🧥 Cuero'] },
  'essence-loewe':         { f: 'Amaderado fresco',  t: 'f', n: ['🍋 Cítricos', '🌿 Salvia', '🪵 Vetiver'] },
  'pure-xs':               { f: 'Oriental',          t: 'a', n: ['🌶️ Jengibre', '🍦 Vainilla', '🧥 Cuero'] },
  '7-loewe':               { f: 'Amaderado especiado', t: 'a', n: ['🍊 Naranja', '🌶️ Pimienta', '🕯️ Incienso'] },
  'eros-versace':          { f: 'Fougère dulce',     t: 'l', n: ['🌿 Menta', '🍏 Manzana verde', '🍦 Vainilla'] },
  'le-male-j-p-g':         { f: 'Oriental',          t: 'l', n: ['💜 Lavanda', '🌿 Menta', '🍦 Vainilla'] },
  'boss-bottled':          { f: 'Amaderado',         t: 'a', n: ['🍎 Manzana', '🌶️ Canela', '🪵 Sándalo'] },
  'acqua-di-gio':          { f: 'Acuático',          t: 'f', n: ['🌊 Notas marinas', '🍋 Bergamota', '🌿 Romero'] },
  'invictus':              { f: 'Fresco',            t: 'f', n: ['🍊 Pomelo', '🌊 Brisa marina', '🌿 Laurel'] },
  'angel-tm':              { f: 'Gourmand',          t: 'a', n: ['☕ Café', '🍮 Caramelo', '🍂 Pachulí'] },
  'dolce-gabbana':         { f: 'Oriental',          t: 'a', n: ['🍂 Tabaco', '🍯 Ámbar', '🌶️ Especias'] },
  'zadig-voltaire':        { f: 'Amaderado',         t: 'l', n: ['🍦 Vainilla', '🪵 Sándalo', '🕯️ Incienso'] },
  'tobacco-vanille-tom-ford': { f: 'Oriental',       t: 'a', n: ['🍂 Tabaco', '🍦 Vainilla', '🍫 Cacao'] },
  'sauvage-dior-elixir':   { f: 'Especiado',         t: 'a', n: ['🌶️ Canela', '💜 Lavanda', '🪵 Sándalo'] },
  'armani-stronger-with-you': { f: 'Oriental',       t: 'a', n: ['🌰 Castaña', '🍦 Vainilla', '🌶️ Cardamomo'] },
  'valentino-born-in-roma': { f: 'Amaderado',        t: 'l', n: ['🧂 Sal mineral', '🌿 Salvia', '🪵 Vetiver'] },
  'aventus-creed':         { f: 'Afrutado',          t: 'f', n: ['🍍 Piña', '🍋 Bergamota', '🔥 Abedul ahumado'] },
  'black-lacquer-tom-ford': { f: 'Amaderado',        t: 'a', n: ['🌶️ Pimienta', '🔥 Madera ahumada', '🕯️ Incienso'] },
  'allure-chanel':         { f: 'Floral',            t: 'l', n: ['🍋 Cítricos', '🌸 Jazmín', '🍦 Vainilla'] },
  'querlain-paris':        { f: 'Floral',            t: 'l', n: ['🌹 Rosa', '💜 Violeta', '🤍 Almizcle'] },
  'omnia-coral-bvlgari':   { f: 'Floral afrutado',   t: 'l', n: ['🌺 Hibisco', '🍓 Bayas de goji', '🍋 Bergamota'] },
  'omnia-cristal-bvlgari': { f: 'Floral fresco',     t: 'f', n: ['🌸 Flor de loto', '🍐 Pera', '🎋 Bambú'] },
  'olympea-rabanne':       { f: 'Oriental',          t: 'l', n: ['🧂 Sal', '🍦 Vainilla', '🌸 Jazmín'] },
  'zadig-voltaire-women':  { f: 'Oriental',          t: 'l', n: ['🍦 Vainilla', '🌰 Castaña', '🌸 Jazmín'] },
  'flower-kenzo':          { f: 'Floral',            t: 'f', n: ['💜 Violeta', '🌹 Rosa', '🍦 Vainilla'] },
  'euphoria-ck':           { f: 'Oriental',          t: 'a', n: ['🍑 Caqui', '🌺 Orquídea', '🪵 Maderas'] },
  'lolita-lempicka':       { f: 'Gourmand',          t: 'l', n: ['🍬 Regaliz', '💜 Violeta', '🍪 Praliné'] },
  'burberry-weekend':      { f: 'Floral fresco',     t: 'f', n: ['🍑 Melocotón', '🌸 Flores blancas', '🍃 Hojas verdes'] },
  'good-girl-ch':          { f: 'Oriental',          t: 'a', n: ['🌸 Jazmín', '☕ Café', '🍫 Cacao'] },
  'ch-212':                { f: 'Floral',            t: 'f', n: ['🌸 Gardenia', '🍊 Mandarina', '🤍 Almizcle'] },
  'si-armani':             { f: 'Chipre',            t: 'a', n: ['🍇 Grosella negra', '🌹 Rosa', '🍦 Vainilla'] },
  'happy-clinique':        { f: 'Cítrico',           t: 'f', n: ['🍊 Naranja', '🍋 Pomelo', '🌸 Flores'] },
  'prada-paradoxe':        { f: 'Ámbar floral',      t: 'l', n: ['🍐 Pera', '🌼 Neroli', '🍯 Ámbar'] },
  'lady-million':          { f: 'Floral dulce',      t: 'a', n: ['🍓 Frambuesa', '🌼 Azahar', '🍯 Miel'] },
  'yara-rosa':             { f: 'Gourmand',          t: 'l', n: ['🌸 Orquídea', '🍊 Mandarina', '🍦 Vainilla'] },
  'halloween-j-del-pozo':  { f: 'Floral',            t: 'l', n: ['💜 Violeta', '🌸 Magnolia', '🕯️ Mirra'] },
  'narciso-rodriguez':     { f: 'Almizclado',        t: 'l', n: ['🤍 Almizcle', '🌹 Rosa', '🍑 Melocotón'] },
  'poeme-lancome':         { f: 'Floral',            t: 'a', n: ['🌸 Amapola azul', '🌼 Mimosa', '🍦 Vainilla'] },
  'angel-mugler':          { f: 'Gourmand',          t: 'a', n: ['🍬 Caramelo', '🍫 Chocolate', '🍂 Pachulí'] },
  'coco-mademoiselle':     { f: 'Chipre',            t: 'l', n: ['🍊 Naranja', '🌹 Rosa', '🍂 Pachulí'] },
  'my-way-armani':         { f: 'Floral',            t: 'f', n: ['🌼 Azahar', '🌸 Tuberosa', '🍦 Vainilla'] },
  'j-adore-dior':          { f: 'Floral',            t: 'l', n: ['🌸 Jazmín', '🌹 Rosa', '🍐 Pera'] },
  'sol-de-janeiro':        { f: 'Gourmand',          t: 'l', n: ['🥜 Pistacho', '🍮 Caramelo salado', '🍦 Vainilla'] },
  'la-nuit-tresor-lancome': { f: 'Oriental',         t: 'a', n: ['🌹 Rosa negra', '🍐 Pera', '🍦 Vainilla'] },
  'issey-miyake':          { f: 'Acuático',          t: 'f', n: ['🌊 Agua', '🍈 Melón', '🌸 Peonía'] },
  'devotion-d-g':          { f: 'Gourmand',          t: 'l', n: ['🍋 Limón confitado', '🌼 Azahar', '🍦 Vainilla'] },
  'light-blue-d-g':        { f: 'Cítrico',           t: 'f', n: ['🍋 Limón', '🍏 Manzana', '🌲 Cedro'] },
  'chanel-n-5':            { f: 'Floral aldehídico', t: 'l', n: ['🌹 Rosa', '🌸 Jazmín', '✨ Aldehídos'] },
  'jean-paul-g':           { f: 'Floral',            t: 'l', n: ['🌼 Azahar', '🌹 Rosa', '🍦 Vainilla'] },
  'carolina-herrera':      { f: 'Floral',            t: 'a', n: ['🍑 Albaricoque', '🌸 Jazmín', '🍯 Miel'] },
  'tous-baby':             { f: 'Suave',             t: 'f', n: ['🧸 Talco', '🌸 Flores suaves', '🍊 Mandarina'] },
  'burberry-baby':         { f: 'Suave',             t: 'f', n: ['💜 Lavanda', '🍦 Vainilla', '🧸 Algodón'] },
};
const FRASCOS = { f: [6, 10, 9], l: [2, 3, 9], a: [1, 4, 5, 7, 8] };
const GN = { unisex: 'Unisex', el: 'Él', ella: 'Ella', infantil: 'Infantil' };
const PERFUMES = [];
const usados = { f: 0, l: 0, a: 0 };
for (const g of GRUPOS) {
  for (const n of LISTA[g.id]) {
    const id = slug(n);
    const ya = PERFUMES.find((p) => p.id === id);
    if (ya) { ya.g.push(g.id); continue; }
    const info = NOTAS[id] || { f: 'Fragancia', t: 'l', n: [] };
    const fr = FRASCOS[info.t];
    const img = `./img/perfume-${fr[usados[info.t]++ % fr.length]}.webp`;
    PERFUMES.push({ id, n, g: [g.id], fam: info.f, notes: info.n, img });
  }
}

const MODA = [
  { id: 'conjunto-topo',  n: 'Conjunto Topo',  d: 'Chaleco y pantalón ancho efecto piel.', p: 69.9, img: './img/moda-conjunto_topo.webp',
    colors: [{ n: 'Topo', h: '#8a7a6a' }], sizes: ['S', 'M', 'L', 'XL'] },
  { id: 'conjunto-denim', n: 'Conjunto Denim', d: 'Chaqueta corta con alamares y pantalón globo.', p: 79.9, img: './img/moda-conjunto_denim.webp',
    colors: [{ n: 'Índigo', h: '#2c3e63' }], sizes: ['S', 'M', 'L', 'XL'] },
  { id: 'body-encaje',    n: 'Body de Encaje', d: 'Body de encaje con copa y manga larga.', p: 29.9, img: './img/moda-body_encaje.webp',
    colors: [{ n: 'Negro', h: '#141414' }, { n: 'Burdeos', h: '#7a1e2c' }, { n: 'Chocolate', h: '#4a2f22' }, { n: 'Blanco', h: '#f1ece2' }], sizes: ['S', 'M', 'L'] },
];

const $ = (s, el = document) => el.querySelector(s);
const eur = (n) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 ? 2 : 0 });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Catálogo ---------- */
function renderPerfumes() {
  const sizes = ML.map((m, i) => `<button class="sz${i === 1 ? ' on' : ''}" data-i="${i}" role="radio" aria-checked="${i === 1}" aria-label="${m.v}">${m.v.replace(' ml', '<span class="u"> ml</span>')}</button>`).join('');
  $('#perfGrid').innerHTML = PERFUMES.map((p) => `
    <article class="card p-card" data-id="${p.id}" data-g="${p.g.join(' ')}" data-q="${esc(slug(p.n + ' ' + p.fam + ' ' + p.notes.join(' ')).replace(/-/g, ' '))}">
      <div class="p-img arch"><img src="${p.img}" alt="" loading="lazy"></div>
      <div class="c-body">
        <h3 class="c-name">${esc(p.n)}</h3>
        <div class="c-meta">${esc(p.fam)} · ${p.g.map((g) => GN[g]).join(' / ')}</div>
        <ul class="notes" aria-label="Notas">${p.notes.map((x) => {
          const [e, ...w] = x.split(' ');
          return `<li><span class="e" aria-hidden="true">${e}</span>${esc(w.join(' '))}</li>`;
        }).join('')}</ul>
        <div class="sizes" role="radiogroup" aria-label="Tamaño">${sizes}</div>
        <div class="c-row">
          <span class="price">${eur(ML[1].p)}</span>
          <button class="add" aria-label="Añadir ${esc(p.n)} a la bolsa">Añadir</button>
        </div>
      </div>
    </article>`).join('');
}

function renderModa() {
  $('#modaGrid').innerHTML = MODA.map((m) => `
    <article class="card m-card reveal" data-id="${m.id}">
      <div class="m-img"><img src="${m.img}" alt="${esc(m.n)}" loading="lazy"></div>
      <div class="c-body">
        <h3 class="c-name">${esc(m.n)}</h3>
        <p class="c-notes">${esc(m.d)}</p>
        <div class="colors">
          ${m.colors.map((c, i) => `<button class="dot${i === 0 ? ' on' : ''}" data-c="${i}" style="background:${c.h}" aria-label="${c.n}" title="${c.n}"></button>`).join('')}
          <span class="cname">${m.colors[0].n}</span>
        </div>
        <div class="sizes" role="radiogroup" aria-label="Talla">
          ${m.sizes.map((s, i) => `<button class="sz${i === 1 ? ' on' : ''}" data-i="${i}" role="radio" aria-checked="${i === 1}">${s}</button>`).join('')}
        </div>
        <div class="c-row">
          <span class="price">${eur(m.p)}</span>
          <button class="add">Añadir a la bolsa</button>
        </div>
      </div>
    </article>`).join('');
}

/* ---------- Interacción de tarjetas ---------- */
document.addEventListener('click', (e) => {
  const sz = e.target.closest('.sz');
  if (sz) {
    const card = sz.closest('.card');
    card.querySelectorAll('.sz').forEach((b) => { b.classList.toggle('on', b === sz); b.setAttribute('aria-checked', b === sz); });
    if (card.classList.contains('p-card')) $('.price', card).textContent = eur(ML[+sz.dataset.i].p);
    return;
  }
  const dot = e.target.closest('.dot');
  if (dot) {
    const card = dot.closest('.card');
    card.querySelectorAll('.dot').forEach((b) => b.classList.toggle('on', b === dot));
    $('.cname', card).textContent = dot.getAttribute('aria-label');
    return;
  }
  const add = e.target.closest('.add');
  if (add) {
    const card = add.closest('.card');
    const i = +$('.sz.on', card).dataset.i;
    if (card.classList.contains('p-card')) {
      const p = PERFUMES.find((x) => x.id === card.dataset.id);
      addToBag({ key: `${p.id}|${i}`, n: p.n, v: ML[i].v, p: ML[i].p, img: p.img });
    } else {
      const m = MODA.find((x) => x.id === card.dataset.id);
      const c = $('.dot.on', card) ? m.colors[+$('.dot.on', card).dataset.c].n : '';
      addToBag({ key: `${m.id}|${i}|${c}`, n: m.n, v: `Talla ${m.sizes[i]}${c ? ' · ' + c : ''}`, p: m.p, img: m.img });
    }
  }
});

let filtro = 'todos';
const PASO = 12;
let limite = PASO;
function filtrar() {
  const q = slug($('#perfSearch').value).replace(/-/g, ' ');
  const cards = [...document.querySelectorAll('#perfGrid .p-card')];
  const ok = cards.filter((c) => (filtro === 'todos' || c.dataset.g.split(' ').includes(filtro)) && (!q || c.dataset.q.includes(q)));
  const max = q ? ok.length : limite;
  cards.forEach((c) => { c.hidden = true; });
  ok.forEach((c, i) => { c.hidden = i >= max; });
  const rest = ok.length - Math.min(max, ok.length);
  $('#perfMore').hidden = rest <= 0;
  $('#perfMore').textContent = `Ver más perfumes (${rest})`;
  $('#perfEmpty').hidden = ok.length > 0;
}
$('.chips').addEventListener('click', (e) => {
  const c = e.target.closest('.chip');
  if (!c) return;
  document.querySelectorAll('.chip').forEach((b) => b.classList.toggle('on', b === c));
  filtro = c.dataset.f;
  limite = PASO;
  filtrar();
});
$('#perfSearch').addEventListener('input', filtrar);
$('#perfMore').addEventListener('click', () => { limite += PASO * 2; filtrar(); });

/* ---------- Bolsa ---------- */
let bag = [];
try { bag = JSON.parse(localStorage.getItem('aura-bolsa')) || []; } catch { bag = []; }
const save = () => { try { localStorage.setItem('aura-bolsa', JSON.stringify(bag)); } catch {} };

function addToBag(item) {
  const found = bag.find((x) => x.key === item.key);
  if (found) found.q++; else bag.push({ ...item, q: 1 });
  save(); renderBag();
  toast(`${item.n} · ${item.v} añadido`);
  const b = $('#bagBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
}

function waLink(text) {
  return `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
}

function renderBag() {
  const n = bag.reduce((a, x) => a + x.q, 0);
  const tot = bag.reduce((a, x) => a + x.q * x.p, 0);
  $('#bagN').textContent = n;
  $('#bagN').classList.toggle('on', n > 0);
  $('#bagTot').textContent = eur(tot);
  $('#bagList').innerHTML = bag.length ? bag.map((x, i) => `
    <li>
      <img src="${x.img}" alt="">
      <div>
        <div class="n">${esc(x.n)}</div>
        <div class="v">${esc(x.v)}</div>
        <div class="qty"><button data-q="-1" data-i="${i}" aria-label="Quitar uno">−</button><span>${x.q}</span><button data-q="1" data-i="${i}" aria-label="Añadir uno">+</button></div>
      </div>
      <div class="pr">${eur(x.p * x.q)}</div>
    </li>`).join('') : '<li class="empty">Tu bolsa está vacía.</li>';
  const wa = $('#bagWa');
  wa.setAttribute('aria-disabled', bag.length ? 'false' : 'true');
  const lines = bag.map((x) => `• ${x.q} × ${x.n} (${x.v}) — ${eur(x.p * x.q)}`);
  wa.href = waLink(`¡Hola, AURA! Me gustaría pedir:\n${lines.join('\n')}\nTotal: ${eur(tot)}`);
}

$('#bagList').addEventListener('click', (e) => {
  const b = e.target.closest('[data-q]');
  if (!b) return;
  const x = bag[+b.dataset.i];
  x.q += +b.dataset.q;
  if (x.q <= 0) bag.splice(+b.dataset.i, 1);
  save(); renderBag();
});

const openBag = (on) => {
  $('#bag').classList.toggle('on', on);
  $('#scrim').classList.toggle('on', on);
  $('#bag').setAttribute('aria-hidden', !on);
  if (on) $('#bagClose').focus();
};
$('#bagBtn').addEventListener('click', () => openBag(true));
$('#bagClose').addEventListener('click', () => openBag(false));
$('#scrim').addEventListener('click', () => openBag(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openBag(false); });

let tt;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('on');
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200);
}

$('#waVisit').href = waLink('¡Hola, AURA! Quería hacer una consulta.');

/* ---------- Animación de entrada ---------- */
(function intro() {
  const el = document.getElementById('intro');
  const root = document.documentElement;
  if (!el || root.classList.contains('no-intro')) { el && el.remove(); return; }
  let done = false;
  const lift = () => {
    if (done) return; done = true;
    el.classList.add('up');
    root.classList.add('intro-off');
    root.classList.remove('intro-on');
    setTimeout(() => el.remove(), 1100);
  };
  const t = setTimeout(lift, 3500);
  const skip = () => { clearTimeout(t); lift(); };
  el.addEventListener('click', skip);
  document.addEventListener('keydown', skip, { once: true });
})();

/* ---------- Arranque ---------- */
renderPerfumes();
filtrar();
renderModa();
renderBag();

const io = 'IntersectionObserver' in window && new IntersectionObserver((es) => {
  es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));
