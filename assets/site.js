{
  const btn = document.querySelector('.lang');
  if (btn) btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.lang === 'ja' ? 'en' : 'ja';
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next;
    try { localStorage.setItem('lang', next); } catch (e) {}
  });
}

/* 背景の星：ゆっくり瞬き、スクロールで少しだけ奥行きが動く */
{
  const cv = document.querySelector('.bgfx .stars');
  if (cv && cv.getContext) {
    const ctx = cv.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W, H, dpr, stars = [];
    const cols = ['#ffffff', '#bfefff', '#4fe3ff', '#c9b8ff', '#ffe1b0'];
    const make = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(W * H / 5200);
      stars = Array.from({ length: n }, () => {
        const z = Math.random();
        return { x: Math.random() * W, y: Math.random() * H, z,
          r: .3 + z * z * 1.5, c: cols[Math.random() < .7 ? 0 : 1 + (Math.random() * 4 | 0)],
          p: Math.random() * 6.28, s: .4 + Math.random() * 1.6 };
      });
    };
    const draw = t => {
      ctx.clearRect(0, 0, W, H);
      const sy = scrollY;
      for (const s of stars) {
        let y = (s.y - sy * s.z * .15) % H; if (y < 0) y += H;
        const a = still ? .8 : .45 + .55 * Math.abs(Math.sin(s.p + t / 1000 * s.s));
        ctx.globalAlpha = a * (.35 + s.z * .65);
        ctx.fillStyle = s.c;
        ctx.beginPath(); ctx.arc(s.x, y, s.r, 0, 6.283); ctx.fill();
        if (s.r > 1.4) { ctx.globalAlpha *= .25; ctx.fillRect(s.x - 4, y - .5, 8, 1); ctx.fillRect(s.x - .5, y - 4, 1, 8); }
      }
      if (!still) requestAnimationFrame(draw);
    };
    make(); addEventListener('resize', () => { make(); if (still) draw(0); });
    if (still) { draw(0); addEventListener('scroll', () => draw(0), { passive: true }); }
    else requestAnimationFrame(draw);
  }
}
