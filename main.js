{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lerp = (a, b, k) => a + (b - a) * k, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;

  // headings: each word rises out of its own line
  for (const h of $$('h1,h2')) { h.setAttribute('aria-label', h.textContent); h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="sp" aria-hidden="true" style="--i:${i}"><i>${w}</i></span>`).join(' '); }
  for (const c of $$('.chap>div')) [...c.children].slice(1).forEach((e, i) => { e.classList.add('rise'); e.style.setProperty('--d', .22 + i * .1 + 's'); });
  for (const e of $$('.player,#parts,.wall p,.rail,.faq details,.get p,.get .row,.get img')) e.classList.add('rise');
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); if (!e.target.closest('.chap')) seen.unobserve(e.target); } else if (e.target.matches('.chap>div')) e.target.classList.remove('in'); }), { threshold: .12 });
  for (const e of $$('.chap>div,.wrap h2,.rise')) if (!e.closest('.chap') || e.matches('.chap>div')) seen.observe(e.matches('h2') ? e.parentElement : e);

  // ── the app window: one pose, one camera and one recording per chapter ──
  // x,y: place on screen (vw, vh). s: size. rx, ry, rz: tilt. fx, fy, z: where the camera looks inside the app.
  const WIDE = [
    { x: 24, y: 3, s: .98, rx: 9, ry: -27, rz: 3, fx: .5, fy: .5, z: 1, v: 'swap' },
    { x: 17, y: 0, s: .90, rx: 4, ry: -15, rz: 0, fx: .72, fy: .36, z: 1.32, v: 'swap' },
    { x: -17, y: 0, s: .90, rx: 5, ry: 17, rz: -1, fx: .5, fy: .5, z: 1.05, v: 'garage' },
    { x: 17, y: 0, s: .90, rx: 3, ry: -14, rz: 0, fx: .48, fy: .46, z: 1.18, v: 'overlay' },
    { x: -18, y: 0, s: .86, rx: 5, ry: 15, rz: 0, fx: .505, fy: .49, z: 1.24, v: 'match' },
    { x: 17, y: 0, s: .90, rx: 6, ry: -16, rz: 1, fx: .5, fy: .5, z: 1.05, v: 'history' },
    { x: 0, y: -6, s: 1.02, rx: 26, ry: 0, rz: 0, fx: .5, fy: .5, z: 1, v: 'history' }];
  const TALL = [
    { x: 26, y: -21, s: .92, rx: 10, ry: -22, rz: 3, fx: .5, fy: .5, z: 1, v: 'swap' },
    { x: 6, y: -16, s: .76, rx: 3, ry: -7, rz: 0, fx: .74, fy: .34, z: 1.6, v: 'swap' },
    { x: 0, y: -16, s: .66, rx: 3, ry: 7, rz: 0, fx: .5, fy: .5, z: 1.1, v: 'garage' },
    { x: 0, y: -16, s: .80, rx: 3, ry: -7, rz: 0, fx: .5, fy: .36, z: 1.4, v: 'overlay' },
    { x: 0, y: -16, s: .66, rx: 3, ry: 7, rz: 0, fx: .505, fy: .48, z: 1.26, v: 'match' },
    { x: 0, y: -16, s: .80, rx: 3, ry: -7, rz: 0, fx: .5, fy: .5, z: 1.35, v: 'history' },
    { x: 0, y: -16, s: .80, rx: 14, ry: 0, rz: 0, fx: .5, fy: .5, z: 1, v: 'history' }];
  // pieces of the app that float in front of the window. l, t, w in % of the window, d = how far in front
  const CHIPS = [
    { k: 0, src: 'classic', l: 2, t: 70, w: 16, d: 130, r: -7 }, { k: 0, src: 'legend', l: 20, t: 62, w: 21, d: 220, r: 5 },
    { k: 1, src: 'legend', l: 9, t: 56, w: 25, d: 170, r: -5 },
    { k: 2, src: 'octane', l: 70, t: 58, w: 25, d: 190, r: 5 },
    { k: 3, src: 'card', l: 5, t: 72, w: 46, d: 200, r: -4 }];
  const screen = $('#screen'), win = $('#win'), vids = {};
  for (const v of ['swap', 'garage', 'overlay', 'match', 'history']) {
    const e = document.createElement('video'); e.muted = e.loop = e.playsInline = true; e.preload = v === 'swap' ? 'auto' : 'none'; e.poster = `img/${v}.webp`; e.src = `media/${v}.mp4`; e.setAttribute('aria-label', 'Recording of the app: ' + v); screen.append(e); vids[v] = e;
  }
  for (const c of CHIPS) { const i = new Image(); i.src = `img/chip-${c.src}.webp`; i.alt = ''; i.style.cssText = `left:${c.l}%;top:${c.t}%;width:${c.w}%`; $('#chips').append(i); c.e = i; }

  const chaps = $$('.chap'), story = $('.story'), stick = $('.stick'), nav = $('#nav'), prog = $('#prog'), player = $('#player'), tilt = $('#tilt');
  let P = null, cur = '', kNow = -1, mx = 0, my = 0, sx = 0, sy = 0, boot = calm ? 1 : 0, last = performance.now();
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; } }, { passive: true });
  const show = v => { if (v === cur) return; cur = v; for (const n in vids) { const on = n === v; vids[n].classList.toggle('on', on); if (!on) vids[n].pause(); } vids[v].currentTime = 0; };
  const order = ['swap', 'garage', 'overlay', 'match', 'history'];

  // ── categories: jump straight to a page of the app ──
  const dock = $('#dock'), pill = $('i', dock), cats = $$('a', dock), spots = cats.map(a => $(a.hash)); let dockOn = -2;
  const jump = el => {
    let y = el.getBoundingClientRect().top + scrollY - 64;
    if (el.matches('.chap')) { const r = el.firstElementChild.getBoundingClientRect(); y = scrollY + (innerWidth <= 860 ? r.bottom - innerHeight * .9 : (r.top + r.bottom) / 2 - innerHeight * .5) + 2; }
    scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' });
  };
  $$('#dock a, #nav nav a').forEach(a => a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); jump($(a.hash)); }));
  const mark = i => { if (i === dockOn) return; dockOn = i; cats.forEach((a, j) => { a.classList.toggle('on', j === i); if (j === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); const a = cats[i]; pill.style.opacity = a ? 1 : 0; if (a) { pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft}px)`; } dock.scrollTo({ left: a ? a.offsetLeft + a.offsetWidth / 2 - dock.clientWidth / 2 : 0, behavior: calm ? 'auto' : 'smooth' }); };
  const remark = () => { const i = dockOn; dockOn = -2; mark(i); }; addEventListener('resize', remark); document.fonts?.ready.then(remark);

  // ── item wall ──
  let ROWS = [];
  const wall = n => { const pick = Array.from({ length: n }, (_, i) => i); tilt.innerHTML = '<div>' + [0, 1, 2, 3, 4].map(r => { const a = pick.filter(i => i % 5 === r); return `<div class="r">${[...a, ...a, ...a, ...a].map(i => `<img src="img/item-${i}.webp" alt="" loading="lazy" width="200" height="238">`).join('')}</div>`; }).join('') + '</div>'; ROWS = $$('.r', tilt); };
  wall(33);

  // ── other pages ──
  $('#rail').innerHTML = [['home', 'Home', 'Your rank, today\'s games, and what is on your car.'], ['tracker', 'Tracker', 'All your ranks, and anyone else\'s by name.'], ['presets', 'Presets', 'Save a full car and put it back in one click, or send it to a friend as a code.'], ['friends', 'Friends', 'Add friends with a code and compare ranks. No account needed.'], ['active', 'Active swaps', 'Everything you changed, with a Restore button on each line.'], ['settings', 'Settings', 'Look, sounds, overlay, and swaps that come back by themselves after a game update.']]
    .map(([f, t, d]) => `<figure><img src="img/page-${f}.webp" width="1280" height="820" loading="lazy" alt="${t} page of Kickoff"><figcaption><b>${t}</b>${d}</figcaption></figure>`).join('');
  const rail = $('#rail'), figs = $$('figure', rail);
  const go = d => { const c = rail.scrollLeft + rail.clientWidth / 2; let i = 0, b = 1e9; figs.forEach((f, j) => { const q = Math.abs(f.offsetLeft + f.offsetWidth / 2 - c); if (q < b) { b = q; i = j; } }); const f = figs[clamp(i + d, 0, figs.length - 1)]; rail.scrollTo({ left: f.offsetLeft + f.offsetWidth / 2 - rail.clientWidth / 2, behavior: calm ? 'auto' : 'smooth' }); };
  $('#prev').onclick = () => go(-1); $('#next').onclick = () => go(1); rail.onkeydown = e => { if (e.key === 'ArrowRight') { go(1); e.preventDefault(); } if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); } };

  // ── frame loop ──
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now; const H = innerHeight, W = innerWidth, tall = W <= 860, S = tall ? TALL : WIDE, y = scrollY, k6 = calm ? 1 : 1 - Math.exp(-dt * 7);
    nav.classList.toggle('on', y > 40); prog.style.transform = `scaleX(${y / Math.max(1, document.documentElement.scrollHeight - H)})`;
    const sr = story.getBoundingClientRect();
    if (sr.bottom > 0) {
      // chapter position: a whole number when a chapter's text is centred
      let k = 0; const mid = H * (tall ? .9 : .5);
      for (let i = 0; i < chaps.length; i++) { const r = chaps[i].firstElementChild.getBoundingClientRect(), c = tall ? r.bottom : (r.top + r.bottom) / 2, n = chaps[i + 1]?.firstElementChild.getBoundingClientRect(), nc = n ? (tall ? n.bottom : (n.top + n.bottom) / 2) : c + H; if (mid >= c - (i ? 0 : 1e9)) k = i + clamp((mid - c) / (nc - c)); }
      if (y < 4) k = 0;
      const i = Math.min(Math.floor(k), S.length - 2), f = ease(clamp((k - i - .22) / .56)), A = S[i], B = S[i + 1], T = {};
      for (const q in A) T[q] = q === 'v' ? 0 : lerp(A[q], B[q], f);
      const lift = Math.sin(f * Math.PI); T.s -= lift * .09; T.rx += lift * 10;
      if (!P) P = { ...T }; for (const q in T) P[q] = lerp(P[q], T[q], k6);
      boot = Math.min(1, boot + dt / 1.7); const b = 1 - (1 - boot) ** 4; sx = lerp(sx, mx, k6 * .6); sy = lerp(sy, my, k6 * .6);
      const fl = calm ? 0 : Math.sin(now / 1900);
      win.style.transform = `translate3d(${P.x * W / 100}px,${P.y * H / 100 + (1 - b) * H * .9 + fl * 5}px,0) scale(${P.s * (.7 + .3 * b)}) rotateX(${P.rx - sy * 7 + (1 - b) * 38}deg) rotateY(${P.ry + sx * 10 - (1 - b) * 30}deg) rotateZ(${P.rz + fl * .3}deg)`;
      const w = win.offsetWidth, h = win.offsetHeight, tx = clamp(w / 2 - P.fx * w * P.z, w - w * P.z, 0), ty = clamp(h / 2 - P.fy * h * P.z, h - h * P.z, 0);
      screen.style.transform = `translate(${tx}px,${ty}px) scale(${P.z})`; win.style.setProperty('--sh', 50 + P.ry * 1.6 + sx * 50 + '%');
      const near = f > .5 ? i + 1 : i; show(S[near].v);
      const vis = sr.bottom > H * .12, v = vids[cur]; if (vis && !calm && v.paused && !document.hidden) v.play().catch(() => { }); if (!vis && !v.paused) v.pause();
      if (near !== kNow) { kNow = near; const nx = vids[order[order.indexOf(S[near].v) + 1]]; if (nx && nx.preload === 'none') nx.preload = 'auto'; }
      for (const c of CHIPS) { const on = c.k === near && Math.abs(k - near) < .42 && boot > .55; if (on !== c.on) { c.on = on; c.e.classList.toggle('on', on); } const u = on ? 1 : 0; c.e.style.transform = `translate3d(${sx * c.d * .16}px,${(1 - u) * 70 + (calm ? 0 : Math.sin(now / 1500 + c.d) * 7)}px,${c.d * u}px) rotate(${c.r * (2 - u)}deg) scale(${.6 + .4 * u})`; }
      $('#jets').style.opacity = clamp(1 - y / (H * .7)) * (jetsDone ? 0 : 1);
    }
    const past = sr.bottom < H * .5; let at = kNow - 1; if (past) spots.forEach((s, j) => { if (j > 4 && s.getBoundingClientRect().top < H * .5) at = j; });
    mark(at); dock.classList.toggle('off', tall ? $('#get').getBoundingClientRect().top < H * .5 : past);
    const pr = player.getBoundingClientRect(); if (pr.top < H * 1.3 && pr.bottom > 0) player.style.setProperty('--t', calm ? 0 : clamp((pr.top - H * .22) / (H * .75)).toFixed(3));
    const wr = tilt.getBoundingClientRect(); if (wr.top < H && wr.bottom > 0 && ROWS.length) ROWS.forEach((r, i) => { const g = r.scrollWidth / 4, m = calm ? i * 60 : (now / 1000 * (18 + i * 5) + (H - wr.top) * .35 + i * 90) % g; r.style.transform = `translate3d(${i % 2 ? m - g : -m}px,0,0)`; });
    const rr = rail.getBoundingClientRect(); if (!calm && rr.top < H && rr.bottom > 0) for (const f of figs) { const b = f.getBoundingClientRect(), q = clamp(((b.left + b.right) / 2 - W / 2) / W, -1, 1); f.style.transform = `rotateY(${-q * 26}deg) translateZ(${-Math.abs(q) * 130}px)`; }
    requestAnimationFrame(frame);
  }

  // ── jets: once over the title, and again around the download ──
  const jets = $('#jets'), jets2 = $('#jets2'); let jetsDone = calm;
  jets.onended = () => { jetsDone = true; }; jets.onerror = () => { jetsDone = true; };
  if (!calm) { jets.play().catch(() => { jetsDone = true; }); new IntersectionObserver(([e]) => { if (e.isIntersecting) jets2.play().catch(() => { }); else jets2.pause(); }, { threshold: .15 }).observe($('#get')); }
  requestAnimationFrame(frame);

  // ── tutorial player ──
  const vid = $('#vid'), seek = $('#seek'), PARTS = /*PARTS*/[[0, 'Open Kickoff'], [14.7, 'Pick the item you own'], [20.8, 'Pick the one you want'], [26.1, 'Change its colour'], [30.8, 'Press Swap'], [35.6, 'Do the whole car'], [53.6, 'Put it back'], [57.2, 'Play and check your rank']]/*END*/;
  const mmss = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'), PLAY = '<path d="M8 5v14l11-7z"/>', PAUSE = '<path d="M7 5h3v14H7zM14 5h3v14h-3z" stroke="none"/>';
  $('#parts').innerHTML = PARTS.map(([t, n], i) => `<li><button data-i="${i}">${n}<small>${mmss(t)}</small></button></li>`).join(''); const pb = $$('#parts button');
  const toggle = () => vid.paused ? vid.play().catch(() => { }) : vid.pause();
  vid.onclick = $('#bigplay').onclick = $('#pp').onclick = toggle;
  vid.onplay = vid.onpause = () => { player.classList.toggle('going', !vid.paused); player.classList.add('used'); $('#pp svg').innerHTML = vid.paused ? PLAY : PAUSE; };
  pb.forEach((b, i) => b.onclick = () => { vid.currentTime = PARTS[i][0] + .02; vid.play().catch(() => { }); });
  const tick = () => { const d = vid.duration || 1, t = vid.currentTime; seek.value = t / d * 1000; seek.style.setProperty('--p', t / d * 100 + '%'); $('#clock').textContent = mmss(t) + ' / ' + mmss(d); pb.forEach((b, i) => b.style.setProperty('--p', clamp((t - PARTS[i][0]) / ((PARTS[i + 1]?.[0] ?? d) - PARTS[i][0])))); };
  vid.ontimeupdate = vid.onloadedmetadata = tick; seek.oninput = () => { vid.currentTime = seek.value / 1000 * (vid.duration || 0); tick(); };
  $('#mute').onclick = () => { vid.muted = !vid.muted; player.classList.toggle('quiet', vid.muted); };
  $('#full').onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : player.requestFullscreen ? player.requestFullscreen().catch(() => { }) : vid.webkitEnterFullscreen?.(); } catch { } };
  $$('[data-watch]').forEach(a => a.addEventListener('click', () => { vid.play().catch(() => { }); }));
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) vid.pause(); }).observe(player);

  // ── smoke behind the page ──
  const cv = $('#smoke'), gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (gl) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pg = gl.createProgram();
    gl.attachShader(pg, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0,1);}'));
    gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform float T,Y,R;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){vec2 p=v*vec2(R,1.)*.5;p.y-=Y*.5;vec3 c=vec3(.020,.032,.072);float w=fb(p*1.6+vec2(T*.03,-T*.02)+20.),w2=fb(p*2.4+w*1.6+vec2(-T*.04,T*.015)+40.);
float s=sin(Y*1.1),a=p.y+Y*.5+.30-p.x*(.5+s*.2)+(w-.5)*.7,b=p.y+Y*.5-.34+p.x*(.42-s*.3)+(w2-.5)*.7;
c+=vec3(.03,.30,1.)*exp(-a*a*8.)*(.15+w2*1.05)*.55;c+=vec3(1.,.36,.06)*exp(-b*b*13.)*(w*w*1.7)*.50;gl_FragColor=vec4(c+(h(gl_FragCoord.xy+T)-.5)/200.,1);}`));
    gl.linkProgram(pg); gl.useProgram(pg); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pg, 0, 'a'); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const uT = gl.getUniformLocation(pg, 'T'), uY = gl.getUniformLocation(pg, 'Y'), uR = gl.getUniformLocation(pg, 'R'); let t0 = 0;
    const size = () => { const q = Math.min(1, 640 / innerWidth); cv.width = innerWidth * q; cv.height = innerHeight * q; gl.viewport(0, 0, cv.width, cv.height); t0 = 0; }; addEventListener('resize', size); size();
    const draw = t => { if (t - t0 > 32 && !document.hidden) { t0 = t; gl.uniform1f(uT, calm ? 8 : t / 1000 + 8); gl.uniform1f(uY, -scrollY / innerHeight * .35); gl.uniform1f(uR, cv.width / cv.height); gl.drawArrays(gl.TRIANGLES, 0, 3); } requestAnimationFrame(draw); }; requestAnimationFrame(draw);
  }

  // ── nav, copy, newest version ──
  const links = $$('#nav nav a'), marks = links.map(a => $(a.hash)), spy = new IntersectionObserver(es => es.forEach(e => links[marks.indexOf(e.target)].classList.toggle('on', e.isIntersecting)), { rootMargin: '-45% 0px -45% 0px' }); marks.forEach(m => spy.observe(m));
  $('#copysha').onclick = async () => { const b = $('#copysha'); try { await navigator.clipboard.writeText($('#sha').textContent); b.textContent = 'Copied'; } catch { const r = document.createRange(); r.selectNodeContents($('#sha')); getSelection().removeAllRanges(); getSelection().addRange(r); b.textContent = 'Selected'; } setTimeout(() => b.textContent = 'Copy', 1600); };
  fetch('https://raw.githubusercontent.com/samosdudz-boop/kickoff-updates/main/manifest.json').then(r => r.json()).then(m => {
    if (!/^\d+\.\d+\.\d+$/.test(m.version) || !/^https:\/\/raw\.githubusercontent\.com\/samosdudz-boop\/kickoff-updates\//.test(m.exe.url)) return;
    $$('[data-ver]').forEach(e => e.textContent = m.version); $$('[data-dl]').forEach(e => e.href = m.exe.url); $$('[data-size]').forEach(e => e.textContent = (m.exe.size / 1e6).toFixed(1) + ' MB'); $('#sha').textContent = m.exe.sha256;
  }).catch(() => { });
}
