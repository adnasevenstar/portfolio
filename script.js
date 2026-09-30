// 1. Etched dial ticks around the hero ring
const ticks = document.getElementById('ticks');
const NS = 'http://www.w3.org/2000/svg';
for (let i = 0; i < 72; i++) {
  const major = i % 6 === 0;
  const line = document.createElementNS(NS, 'line');
  line.setAttribute('x1', 0);
  line.setAttribute('x2', 0);
  line.setAttribute('y1', major ? -90 : -90);
  line.setAttribute('y2', major ? -78 : -84);
  line.setAttribute('transform', `rotate(${i * 5})`);
  ticks.appendChild(line);
}
const dial = document.createElementNS(NS, 'circle');
dial.setAttribute('r', 90);
ticks.appendChild(dial);

// 2. Scroll-drawn PCB trace on the left edge
const root = document.documentElement;
function updateTrace() {
  const max = root.scrollHeight - window.innerHeight;
  root.style.setProperty('--p', max > 0 ? Math.min(window.scrollY / max, 1) : 0);
}
window.addEventListener('scroll', updateTrace, { passive: true });
window.addEventListener('resize', updateTrace);
updateTrace();

// 3. Night sky toggle (remembers choice when storage is available)
const btn = document.getElementById('theme');
try {
  const saved = localStorage.getItem('theme');
  if (saved) root.dataset.theme = saved;
} catch (e) { /* storage blocked: fall back to system setting */ }

btn.addEventListener('click', () => {
  const isDark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = isDark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});
