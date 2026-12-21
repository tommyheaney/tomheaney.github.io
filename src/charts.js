/* Sample dashboard charts. Plain SVG, no chart library.
   All numbers are illustrative sample data and are labelled as such on the page. */

const NS = 'http://www.w3.org/2000/svg';
const REVENUE = [14.2, 15.1, 13.8, 16.4, 17.0, 16.2, 18.9, 19.6, 18.4, 21.3, 22.8, 24.1]; // £k per week, sums to £217.8k
const FUNNEL = [
  ['Sessions', 48200],
  ['Viewed a product', 21700],
  ['Added to basket', 4820],
  ['Reached checkout', 2170],
  ['Purchased', 1010],
];
const CHANNELS = [
  ['Organic search', 31],
  ['Paid search', 22],
  ['Direct', 18],
  ['Paid social', 12],
  ['Email', 9],
  ['Referral', 8],
];

const el = (name, attrs = {}, parent) => {
  const n = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (parent) parent.appendChild(n);
  return n;
};
const fmt = n => n.toLocaleString('en-GB');

/* Horizontal bar with only the data end rounded (baseline end square). */
function barPath(x, y, w, h, r = 4) {
  r = Math.min(r, w, h / 2);
  return `M${x},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}H${x}Z`;
}

function tooltip(container) {
  const t = document.createElement('div');
  t.className = 'tip';
  t.hidden = true;
  container.appendChild(t);
  return {
    show(html, svg, vx, vy) {
      const box = svg.getBoundingClientRect();
      const vb = svg.viewBox.baseVal;
      const sx = box.width / vb.width, sy = box.height / vb.height;
      t.innerHTML = html;
      t.hidden = false;
      let left = vx * sx;
      const half = t.offsetWidth / 2;
      left = Math.max(half, Math.min(box.width - half, left));
      t.style.left = left + 'px';
      t.style.top = vy * sy + 'px';
    },
    hide() { t.hidden = true; },
  };
}

function revenueChart(root, W) {
  const H = W < 420 ? 200 : 230, m = { t: 18, r: 14, b: 26, l: 30 };
  const iw = W - m.l - m.r, ih = H - m.t - m.b;
  const max = 25;
  const x = i => m.l + (i / (REVENUE.length - 1)) * iw;
  const y = v => m.t + ih - (v / max) * ih;

  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Line chart of weekly revenue, sample data, rising from £14.2k in week 1 to £24.1k in week 12' });
  const defs = el('defs', {}, svg);
  const grad = el('linearGradient', { id: 'rev-fill', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: '0%', 'stop-color': '#338ced', 'stop-opacity': '0.28' }, grad);
  el('stop', { offset: '100%', 'stop-color': '#338ced', 'stop-opacity': '0' }, grad);

  for (let v = 0; v <= max; v += 5) {
    el('line', { class: v === 0 ? 'axis' : 'grid', x1: m.l, x2: W - m.r, y1: y(v), y2: y(v) }, svg);
    el('text', { x: m.l - 8, y: y(v) + 4, 'text-anchor': 'end' }, svg).textContent = v;
  }
  REVENUE.forEach((_, i) => {
    if (i % (W < 420 ? 3 : 2) === (W < 420 ? 2 : 1)) el('text', { x: x(i), y: H - 6, 'text-anchor': 'middle' }, svg).textContent = `W${i + 1}`;
  });

  const pts = REVENUE.map((v, i) => [x(i), y(v)]);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('');
  el('path', { class: 'area', d: `${line}L${x(REVENUE.length - 1)},${y(0)}L${x(0)},${y(0)}Z` }, svg);
  el('path', { class: 'line', d: line }, svg);

  // direct label on the last point only
  const last = pts[pts.length - 1];
  el('circle', { class: 'dot', cx: last[0], cy: last[1], r: 4 }, svg);
  el('text', { class: 'val', x: last[0] - 8, y: last[1] - 10, 'text-anchor': 'end' }, svg).textContent = '£24.1k';

  const cross = el('line', { class: 'cross', x1: 0, x2: 0, y1: m.t, y2: m.t + ih, visibility: 'hidden' }, svg);
  const dot = el('circle', { class: 'dot', r: 5, visibility: 'hidden' }, svg);
  const hit = el('rect', { class: 'hit', x: m.l, y: m.t, width: iw, height: ih }, svg);

  root.appendChild(svg);
  const tip = root._tip;
  const move = evt => {
    const box = svg.getBoundingClientRect();
    const px = ((evt.clientX - box.left) / box.width) * W;
    const i = Math.max(0, Math.min(REVENUE.length - 1, Math.round(((px - m.l) / iw) * (REVENUE.length - 1))));
    const [cx, cy] = pts[i];
    cross.setAttribute('x1', cx); cross.setAttribute('x2', cx); cross.setAttribute('visibility', 'visible');
    dot.setAttribute('cx', cx); dot.setAttribute('cy', cy); dot.setAttribute('visibility', 'visible');
    tip.show(`Week ${i + 1}: <b>£${REVENUE[i].toFixed(1)}k</b>`, svg, cx, cy);
  };
  const leave = () => { cross.setAttribute('visibility', 'hidden'); dot.setAttribute('visibility', 'hidden'); tip.hide(); };
  hit.addEventListener('pointermove', move);
  hit.addEventListener('pointerdown', move);
  hit.addEventListener('pointerleave', leave);
}

function barChart(root, W, rows, { label, valueText, tipText, labelW = 118 }) {
  const rowH = 32, barH = 16, m = { t: 4, r: 50, b: 4, l: labelW };
  const H = m.t + m.b + rows.length * rowH;
  const iw = W - m.l - m.r;
  const max = Math.max(...rows.map(r => r[1]));
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': label });
  el('line', { class: 'axis', x1: m.l, x2: m.l, y1: m.t, y2: H - m.b }, svg);
  root.appendChild(svg);
  const tip = root._tip;

  rows.forEach(([name, v], i) => {
    const y = m.t + i * rowH + (rowH - barH) / 2;
    const w = Math.max(2, (v / max) * iw);
    el('text', { x: m.l - 8, y: y + barH / 2 + 4, 'text-anchor': 'end' }, svg).textContent = name;
    el('path', { class: 'bar', d: barPath(m.l + 1, y, w, barH) }, svg);
    el('text', { class: 'val', x: m.l + w + 7, y: y + barH / 2 + 4 }, svg).textContent = valueText(v, i);
    const hit = el('rect', { class: 'hit', x: 0, y: m.t + i * rowH, width: W, height: rowH }, svg);
    const show = () => { tip.show(tipText(name, v, i), svg, m.l + w / 2, y); };
    hit.addEventListener('pointerenter', show);
    hit.addEventListener('pointerdown', show);
    hit.addEventListener('pointerleave', () => tip.hide());
  });
}

function tables(root) {
  const mk = (caption, head, rows) => {
    const t = document.createElement('table');
    t.innerHTML = `<caption>${caption}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>` +
      `<tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>`;
    root.appendChild(t);
  };
  mk('Weekly revenue (sample)', ['Week', 'Revenue'], REVENUE.map((v, i) => [`Week ${i + 1}`, `£${v.toFixed(1)}k`]));
  mk('Checkout funnel (sample)', ['Stage', 'Sessions', 'Of all sessions'], FUNNEL.map(([n, v]) => [n, fmt(v), ((v / FUNNEL[0][1]) * 100).toFixed(1) + '%']));
  mk('Sessions by channel (sample)', ['Channel', 'Share'], CHANNELS.map(([n, v]) => [n, v + '%']));
}

export function initCharts() {
  const rev = document.getElementById('chart-revenue');
  const fun = document.getElementById('chart-funnel');
  const ch = document.getElementById('chart-channels');
  const tb = document.getElementById('dash-tables');
  if (!rev || !fun || !ch) return;
  const draw = (root, fn) => {
    root._tip = root._tip || tooltip(root);
    let last = 0;
    const render = () => {
      const w = Math.round(root.clientWidth);
      if (!w || w === last) return;
      last = w;
      root.querySelector('svg')?.remove();
      root._tip.hide();
      fn(w);
    };
    render();
    if ('ResizeObserver' in window) new ResizeObserver(render).observe(root);
  };
  draw(rev, w => revenueChart(rev, w));
  draw(fun, w => barChart(fun, w, FUNNEL, {
    label: 'Bar chart of the checkout funnel, sample data: 48,200 sessions down to 1,010 purchases',
    valueText: v => (v >= 10000 ? (v / 1000).toFixed(1) + 'k' : fmt(v)),
    tipText: (n, v) => `${n}: <b>${fmt(v)}</b> (${((v / FUNNEL[0][1]) * 100).toFixed(1)}% of sessions)`,
    labelW: 118,
  }));
  draw(ch, w => barChart(ch, w, CHANNELS, {
    label: 'Bar chart of sessions by channel, sample data: organic search largest at 31%',
    valueText: v => v + '%',
    tipText: (n, v) => `${n}: <b>${v}%</b> of sessions`,
    labelW: 100,
  }));
  if (tb) tables(tb);
}
