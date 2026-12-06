/* Donkload-Webseite – Weihnachtsstimmung (1. Dezember bis 6. Januar).
   Nur Dekoration: Nikolausmütze, Lichterkette, Schneefall, Schneehauben.
   Testen außerhalb der Saison: ?xmas=1 (an) bzw. ?xmas=0 (aus). */
(() => {
  const q = new URLSearchParams(location.search).get('xmas');
  const now = new Date();
  const season = now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 6);
  if (q === '0' || (!season && q !== '1')) return;
  const root = document.documentElement;
  root.setAttribute('data-xmas', '');
  window.DK_XMAS = true; // site.js zeigt dann den Screenshot der Weihnachtsedition
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const HAT = `<svg viewBox="0 0 120 100" aria-hidden="true"><defs>
    <linearGradient id="xh-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a68"/><stop offset=".55" stop-color="#dc1f34"/><stop offset="1" stop-color="#8f0d1d"/></linearGradient>
    <radialGradient id="xh-fur" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#eef1fa"/><stop offset="1" stop-color="#c9cfe0"/></radialGradient></defs>
    <path d="M18 76 C24 44 46 18 76 12 C96 8 112 16 114 34 C106 28 96 28 90 34 C80 44 82 60 98 76 Z" fill="url(#xh-red)"/>
    <path d="M40 40 C52 26 66 20 80 18" fill="none" stroke="#ff8c96" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <rect x="8" y="68" width="100" height="22" rx="11" fill="url(#xh-fur)"/>
    <path d="M16 74 q6 -3 12 0 q6 3 12 0 q6 -3 12 0 q6 3 12 0 q6 -3 12 0 q6 3 12 0 q6 -3 12 0" fill="none" stroke="#d5dae8" stroke-width="2" opacity=".8"/>
    <circle cx="112" cy="36" r="10.5" fill="url(#xh-fur)"/></svg>`;
  const HOLLY = `<svg viewBox="0 0 48 28" aria-hidden="true">
    <path d="M24 16 C18 6 8 4 2 8 C6 9 6 13 3 15 C8 15 9 19 7 22 C14 21 20 19 24 16Z" fill="#1f9d48" stroke="#0e5c27" stroke-width="1.2"/>
    <path d="M24 16 C30 6 40 4 46 8 C42 9 42 13 45 15 C40 15 39 19 41 22 C34 21 28 19 24 16Z" fill="#23ad52" stroke="#0e5c27" stroke-width="1.2"/>
    <circle cx="20" cy="17" r="4" fill="#e3263a"/><circle cx="28" cy="17" r="4" fill="#e3263a"/><circle cx="24" cy="12.5" r="4" fill="#f0394c"/></svg>`;
  const mk = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; };

  // Mütze auf dem Esel im Kopfbereich
  const art = document.querySelector('.hero__art');
  if (art) art.append(mk('span', 'xmas-hat', HAT));

  // Stechpalme am Logo
  const brand = document.querySelector('.nav__brand');
  if (brand) brand.append(mk('span', 'xmas-holly', HOLLY));

  // Lichterkette unter der Navigation
  const nav = document.querySelector('.nav');
  if (nav) {
    const wrap = mk('div', 'xmas-lights');
    wrap.setAttribute('aria-hidden', 'true');
    const swags = Math.max(4, Math.round(window.innerWidth / 190)), per = 6, sag = 50;
    let d = '';
    for (let s = 0; s < swags; s++) {
      const x0 = (s / swags) * 1000, x1 = ((s + 1) / swags) * 1000;
      d += `${s === 0 ? `M${x0} 2` : ''} Q${(x0 + x1) / 2} ${2 + sag * 1.9} ${x1} 2 `;
    }
    wrap.innerHTML = `<svg viewBox="0 0 1000 100" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="#1d5a2c" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`;
    const col = ['r', 'g', 'y', 'b', 'w'];
    let n = 0;
    for (let s = 0; s < swags; s++) for (let k = 1; k < per; k++) {
      const t = k / per, b = mk('i', `xmas-bulb xmas-bulb--${col[n % 5]}`);
      b.style.left = `${((s + t) / swags) * 100}%`;
      b.style.top = `${2 + 2 * t * (1 - t) * sag * 1.9}%`;
      b.style.animationDelay = `${((n * 0.37) % 2.4).toFixed(2)}s`;
      wrap.append(b); n++;
    }
    nav.append(wrap);
  }

  // Leiser Schneefall über der Seite (max. 30 Bilder/s, pausiert im Hintergrund)
  if (reduce) return;
  const c = mk('canvas', 'xmas-snow');
  c.setAttribute('aria-hidden', 'true');
  document.body.append(c);
  const ctx = c.getContext('2d');
  let W = 0, H = 0, flakes = [], raf = 0, last = 0;
  const flake = (any) => ({ x: Math.random() * W, y: any ? Math.random() * H : -8, r: 1 + Math.random() * 2.6,
    vy: 18 + Math.random() * 34, sw: Math.random() * 6.3, vs: .5 + Math.random(), a: .35 + Math.random() * .5 });
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const want = Math.round(Math.min(110, Math.max(35, W / 16)));
    while (flakes.length < want) flakes.push(flake(true));
    flakes.length = want;
  };
  const frame = (t) => {
    raf = requestAnimationFrame(frame);
    if (t - last < 33) return;
    const dt = last ? Math.min(.1, (t - last) / 1000) : 0; last = t;
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#fff';
    for (const f of flakes) {
      f.sw += f.vs * dt; f.y += f.vy * dt; f.x += Math.sin(f.sw) * 14 * dt;
      if (f.y > H + 8) Object.assign(f, flake(false));
      ctx.globalAlpha = f.a; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    }
  };
  size(); addEventListener('resize', size);
  raf = requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(raf); last = 0;
    if (!document.hidden) raf = requestAnimationFrame(frame);
  });
})();
