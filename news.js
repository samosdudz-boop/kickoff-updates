{
  const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, list = $('#log'), nav = $('#nav'), prog = $('#prog'), trail = $('#trail');
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  let entries = window.CHANGELOG.slice();
  const day = d => new Date(d + 'T12:00:00').toLocaleDateString(KT.lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { threshold: .1, rootMargin: '0px 0px -8% 0px' });
  const draw = first => {
    const fr = KT.lang === 'fr', open = new Set(first ? [] : [...list.children].filter(e => e.classList.contains('in')).map(e => e.dataset.v));
    list.innerHTML = entries.map((e, i) => `<li data-v="${esc(e.v)}"${open.has(e.v) ? ' class="in"' : ''}><div class="ver"><b>${esc(e.v)}</b>${e.from ? `<span>${fr ? 'depuis' : 'since'} ${esc(e.from)}</span>` : ''}${i ? '' : `<em>${KT.t('Newest')}</em>`}<time${e.d ? ` datetime="${e.d}"` : ''}>${e.d ? day(e.d) : KT.t('Just out')}</time></div>
      <div class="what"><h3>${esc(fr ? e.fr : e.en)}</h3><ul>${e.li.map(l => `<li>${esc(fr ? l[1] : l[0])}</li>`).join('')}</ul>${e.img ? `<img src="img/${e.img}.webp" width="1440" height="922" loading="lazy" alt="">` : ''}</div></li>`).join('');
    [...list.children].forEach(e => { if (!e.classList.contains('in')) seen.observe(e); });
  };
  draw(true); addEventListener('kickoff-lang', () => draw(false));

  // a version that is out in the app but not written up here yet
  const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };
  window.KNEWEST.then(m => { if (!m || !newer(m.version, entries[0].v)) return; const li = String(m.notes || '').split(/\n+|(?<=[.!])\s+(?=[A-Z])/).map(s => s.trim()).filter(Boolean).map(s => [s, s]); entries = [{ v: m.version, d: '', en: 'Kickoff ' + m.version, fr: 'Kickoff ' + m.version, li }, ...entries]; draw(false); });

  const move = () => {
    const y = scrollY, H = innerHeight, r = list.getBoundingClientRect(); nav.classList.toggle('on', y > 40);
    prog.style.transform = `scaleX(${y / Math.max(1, document.documentElement.scrollHeight - H)})`;
    trail.style.transform = `scaleY(${calm ? 1 : Math.min(1, Math.max(0, (H * .62 - r.top) / r.height))})`;
  };
  addEventListener('scroll', move, { passive: true }); addEventListener('resize', move); new ResizeObserver(move).observe(list); move();
}
