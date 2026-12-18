(() => {
  const top = document.createElement('div');
  top.id = 'pwd-top';
  top.innerHTML = '<span>🐳 xaviTIC · Docker Playground</span><span class="sub" id="pwd-clock"></span>';

  const side = document.createElement('div');
  side.id = 'pwd-side';
  const h = document.createElement('h3'); h.textContent = 'Open ports';
  const list = document.createElement('div');
  side.append(h, list);
  document.body.append(top, side);

  const t0 = Date.now();
  setInterval(() => {
    const s = Math.floor((Date.now() - t0) / 1000);
    document.getElementById('pwd-clock').textContent =
      'Session ' + String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }, 1000);

  async function refresh() {
    try {
      const res = await fetch('/__panel/ports', { cache: 'no-store' });
      const containers = await res.json();
      const seen = new Map();
      for (const c of containers) {
        for (const p of c.Ports || []) {
          if (p.PublicPort && p.Type === 'tcp' && !seen.has(p.PublicPort)) {
            seen.set(p.PublicPort, (c.Names[0] || '').replace('/', ''));
          }
        }
      }
      list.replaceChildren();
      if (!seen.size) {
        const e = document.createElement('div');
        e.className = 'empty';
        e.textContent = 'Ningún puerto publicado. Prueba: docker run -d -p 8082:80 nginx';
        list.append(e);
      }
      [...seen.entries()].sort((a, b) => a[0] - b[0]).forEach(([port, name]) => {
        const a = document.createElement('a');
        a.className = 'port';
        a.href = `http://${location.hostname}:${port}`;
        a.target = '_blank';
        a.rel = 'noopener';
        a.innerHTML = '<span class="num"></span><span class="name"></span><span class="open">OPEN</span>';
        a.querySelector('.num').textContent = port;
        a.querySelector('.name').textContent = name;
        list.append(a);
      });
    } catch (e) { /* DinD aún no listo */ }
  }
  refresh();
  setInterval(refresh, 3000);
})();
