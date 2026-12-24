// Shared by every page: language, smoke background, newest version.
window.KT = (() => {
  const FR = {
    // header, dock
    'What it does': 'Ce que ça fait', 'Tutorial': 'Tuto', 'Screens': 'Captures', 'Questions': 'Questions', "What's new": 'Nouveautés', 'News': 'Nouveautés', 'Home page': 'Accueil',
    'Download': 'Télécharger', 'Download for Windows': 'Télécharger pour Windows', 'Watch the tutorial': 'Voir le tuto',
    'Swap': 'Swap', 'Garage': 'Garage', 'Overlay': 'Overlay', 'Matches': 'Matchs', 'History': 'Historique', 'Items': 'Items',
    'Sections': 'Sections', 'Categories': 'Catégories', 'Language': 'Langue',
    // chapters
    'Swap the items on your Rocket League car': 'Change les items de\u00a0ta voiture Rocket League',
    "Pick the one you own, pick the one you want to see, press Swap. Kickoff also shows everyone's rank while you play.": "Choisis celui que tu as, celui que tu veux voir, et appuie sur Swap. Kickoff affiche aussi le rank de tout le monde pendant que tu joues.",
    'Version': 'Version', '. Only you see the swapped items.': '. Toi seul vois les items changés.',
    'Two clicks and a button': 'Deux clics et un bouton',
    'Choose the item you wear, then the one you want. Search by name, filter by rarity, pick a colour if you like. Your original file is copied to a safe place first.': "Choisis l'item que tu portes, puis celui que tu veux. Cherche par nom, filtre par rareté, prends une couleur si tu veux. Ton fichier d'origine est d'abord mis à l'abri.",
    'Build the whole car at once': "Toute la voiture d'un coup",
    'The Garage has a slot for each of the 13 categories. Fill the ones you want and press Apply everything. If the game is open, it waits and does it when you close it.': "Le Garage a une case pour chacune des 13 catégories. Remplis celles que tu veux et appuie sur Apply everything. Si le jeu est ouvert, l'app attend que tu le fermes.",
    'Your rank on top of the game': 'Ton rank par-dessus le jeu',
    'MMR, wins and streak sit in a corner while you play. Hold Tab to see the rank of everyone in the match. Move the card, resize it, make it see-through.': "Ton MMR, tes victoires et ta série restent dans un coin pendant que tu joues. Maintiens Tab pour voir le rank de tous les joueurs. Tu peux déplacer la carte, l'agrandir et la rendre transparente.",
    'Open any match again': "Rouvre n'importe quel match",
    'Scoreboard, ranks, every goal with its speed, and your numbers next to your own average.': 'Le tableau des scores, les ranks, chaque but avec sa vitesse, et tes chiffres à côté de ta moyenne.',
    'Find out where you win': 'Regarde où tu gagnes',
    'Win rate by map and by hour, your best teammate, and your MMR over the last month.': 'Tes victoires par map et par heure, ton meilleur coéquipier, et ton MMR sur le dernier mois.',
    // tutorial
    'Watch it once, then do it': 'Regarde une fois, puis fais-le',
    'Open Kickoff': 'Ouvre Kickoff', 'Pick the item you own': "Choisis l'item que tu as", 'Pick the one you want': 'Choisis celui que tu veux', 'Change its colour': 'Change sa couleur', 'Press Swap': 'Appuie sur Swap', 'Do the whole car': 'Fais toute la voiture', 'Put it back': "Remets l'original", 'Play and check your rank': 'Joue et suis ton rank',
    'Play the tutorial': 'Lancer le tuto', 'Play or pause': 'Lecture ou pause', 'Position in the video': 'Position dans la vidéo', 'Sound on or off': 'Activer ou couper le son', 'Full screen': 'Plein écran',
    // items and screens
    '9,443 items in 13 categories': '9\u00a0443 items dans 13\u00a0catégories',
    'Cars, decals, wheels, boosts, trails, goal explosions, toppers, antennas, paint finishes, engine sounds, banners, borders and anthems.': 'Voitures, decals, roues, boosts, traînées, explosions de but, toppers, antennes, peintures, sons de moteur, bannières, bordures et hymnes.',
    'The rest of the app': "Le reste de l'app", 'Previous screen': 'Capture précédente', 'Next screen': 'Capture suivante', 'App screens': "Captures de l'app",
    'Home': 'Accueil', "Your rank, today's games, and what is on your car.": 'Ton rank, tes parties du jour, et ce que tu as sur ta voiture.',
    'Tracker': 'Tracker', "All your ranks, and anyone else's by name.": "Tous tes ranks, et ceux de n'importe qui en tapant son nom.",
    'Presets': 'Presets', 'Save a full car and put it back in one click, or send it to a friend as a code.': 'Enregistre une voiture complète et remets-la en un clic, ou envoie-la à un pote avec un code.',
    'Friends': 'Amis', 'Add friends with a code and compare ranks. No account needed.': 'Ajoute tes potes avec un code et comparez vos ranks. Pas besoin de compte.',
    'Active swaps': 'Swaps actifs', 'Everything you changed, with a Restore button on each line.': 'Tout ce que tu as changé, avec un bouton Restore sur chaque ligne.',
    'Settings': 'Réglages', 'Look, sounds, overlay, and swaps that come back by themselves after a game update.': 'Le look, les sons, l’overlay, et les swaps qui reviennent tout seuls après une mise à jour du jeu.',
    'Real screens of Kickoff 3.0. The players and matches in them are made up.': 'Vraies captures de Kickoff 3.0. Les joueurs et les matchs affichés sont inventés.',
    // questions
    'Before you install': "Avant d'installer",
    'Can other players see my swapped items?': 'Les autres joueurs voient mes items changés ?',
    'No. The change is in the files on your PC, so only your screen shows it. Everyone else sees the item you really own.': "Non. Le changement est dans les fichiers de ton PC, donc il n'apparaît que sur ton écran. Les autres voient l'item que tu as vraiment.",
    'Can I get banned?': 'Je peux me faire bannir ?',
    "Nobody can promise you zero risk. Kickoff never touches the game's memory and leaves the anti-cheat alone, but it does change local game files, and Psyonix does not approve that. Use it at your own risk, and press Restore if you want the original files back.": "Personne ne peut te promettre zéro risque. Kickoff ne touche jamais à la mémoire du jeu ni à l'anti-cheat, mais il change des fichiers du jeu sur ton PC, et Psyonix ne l'approuve pas. Tu l'utilises à tes risques, et tu appuies sur Restore pour retrouver les fichiers d'origine.",
    'Does every item work?': 'Tous les items marchent ?',
    'No. Most do, but around 180 files are locked with a key nobody has published, and some pairs can make the game crash. Kickoff marks the risky ones before you apply them.': "Non. La plupart oui, mais environ 180 fichiers sont verrouillés avec une clé que personne n'a publiée, et certaines combinaisons peuvent faire planter le jeu. Kickoff signale celles à risque avant que tu les appliques.",
    'Why does Windows warn me about the file?': 'Pourquoi Windows me met en garde ?',
    'The app is not signed with a paid certificate, so Windows does not know it yet. Compare the SHA-256 below with your file if you want to be sure it is the right one.': "L'app n'est pas signée avec un certificat payant, donc Windows ne la connaît pas encore. Compare le SHA-256 plus bas avec celui de ton fichier pour être sûr que c'est le bon.",
    'Something is broken, who do I ask?': 'Un truc ne marche pas, je demande à qui ?',
    'Open Support in the app and write to the staff. You can add your Kickoff report in one click, and the answer shows up in the same place.': "Ouvre Support dans l'app et écris au staff. Tu peux joindre ton rapport Kickoff en un clic, et la réponse arrive au même endroit.",
    'Create': 'Créer', 'Start from any boost, trail or explosion and make it yours: colours, particles, your own pictures.': "Pars de n'importe quel boost, traînée ou explosion et fais le tien : couleurs, particules, tes propres images.",
    'Support': 'Support', 'Write to the staff without leaving the app, and read the answer right there.': "Écris au staff sans quitter l'app, et lis la réponse au même endroit.",
    'How do I go back?': 'Comment je reviens en arrière ?',
    'Open My car, then Active, and press Restore on one item, or Restore all. The backup goes back exactly as it was. You can also use the file check in Epic or Steam.': "Ouvre My car, puis Active, et appuie sur Restore pour un item, ou sur Restore all pour tout. L'original revient exactement comme avant. Tu peux aussi passer par la vérification des fichiers d'Epic ou de Steam.",
    'Epic or Steam?': 'Epic ou Steam ?',
    'Kickoff looks for both and finds the game folder by itself. You can also choose the folder by hand.': 'Kickoff cherche les deux et trouve le dossier du jeu tout seul. Tu peux aussi choisir le dossier toi-même.',
    // download, footer
    'Get Kickoff': 'Prends Kickoff',
    'One file, nothing to install. It finds the game by itself and updates from inside the app.': "Un seul fichier, rien à installer. L'app trouve le jeu toute seule et se met à jour depuis l'intérieur.",
    'Join the Discord': 'Rejoindre le Discord', 'Kickoff on Discord': 'Kickoff sur Discord', 'Discord': 'Discord',
    'You can also ask the other players, or open a ticket on Discord.': 'Tu peux aussi demander aux autres joueurs, ou ouvrir un ticket sur Discord.',
    'Check the file': 'Vérifier le fichier', 'Copy': 'Copier', 'Copied': 'Copié', 'Selected': 'Sélectionné',
    'Kickoff is a fan project. It is not made, approved or supported by Psyonix or Epic Games. Rocket League and its items belong to Psyonix LLC.': "Kickoff est un projet de fan. Il n'est ni fait, ni approuvé, ni soutenu par Psyonix ou Epic Games. Rocket League et ses items appartiennent à Psyonix LLC.",
    'Releases on GitHub': 'Versions sur GitHub',
    // news page
    'Everything new in Kickoff': 'Tout ce qui est nouveau dans Kickoff',
    'The app updates by itself when you open it, so you already have the top one.': "L'app se met à jour toute seule quand tu l'ouvres, donc tu as déjà la première de la liste.",
    'Small versions are grouped. Test versions are left out.': 'Les petites versions sont regroupées. Les versions de test ne sont pas dans la liste.',
    'Newest': 'Dernière', 'Just out': 'Vient de sortir', 'Back to the site': 'Retour au site',
    'Kickoff is a Windows app that swaps the items on your Rocket League car and shows ranks while you play.': 'Kickoff est une app Windows qui change les items de ta voiture Rocket League et affiche les ranks pendant que tu joues.',
    'Every version of Kickoff and what it changed.': 'Toutes les versions de Kickoff et ce qui a changé.',
  };
  let store = null; try { store = localStorage.getItem('kickoff-lang'); } catch { }
  const asked = new URLSearchParams(location.search).get('lang');
  let lang = [asked, store].find(l => l === 'fr' || l === 'en') || ((navigator.languages?.[0] || navigator.language || 'en').toLowerCase().startsWith('fr') ? 'fr' : 'en');
  const missing = new Set(), t = s => { if (lang === 'en') return s; const mb = s.match(/^([\d.]+) MB$/); if (mb) return mb[1].replace('.', ',') + ' Mo'; if (s in FR) return FR[s].replace(/ ([?!:])/g, '\u00a0$1'); const pg = s.match(/^(.+) page of Kickoff$/); if (pg) return `Page ${t(pg[1])} de Kickoff`; if (s === 'Kickoff') return s; if (/[a-z]{3}/i.test(s)) missing.add(s); return s; };
  const split = h => { const s = t(h._en ??= h.textContent.trim().replace(/\s+/g, ' ')); h.setAttribute('aria-label', s); h.innerHTML = s.split(/ +/).map((w, i) => `<span class="sp" aria-hidden="true" style="--i:${i}"><i>${w}</i></span>`).join(' '); };
  const apply = (root = document.body) => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = []; while (w.nextNode()) list.push(w.currentNode);
    for (const n of list) { const p = n.parentElement; if (!p || p.closest('script,style,code,h1,h2,[data-raw]') || !n.data.trim()) continue; n._en ??= n.data; const s = n._en.trim(); n.data = n._en.replace(s, () => t(s)); }
    const els = [root, ...root.querySelectorAll('[aria-label],[alt]')]; for (const e of els) for (const a of ['aria-label', 'alt']) { if (!e.getAttribute?.(a) || e.matches('h1,h2,video,[data-raw]')) continue; const m = e._at ??= {}; m[a] ??= e.getAttribute(a); e.setAttribute(a, t(m[a])); }
    root.querySelectorAll('h1,h2').forEach(split);
  };
  const desc = document.querySelector('meta[name=description]'), dEn = desc.content;
  const sync = () => { document.documentElement.lang = lang; desc.content = t(dEn); document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang)); };
  const set = l => { if (l === lang) return; lang = l; try { localStorage.setItem('kickoff-lang', l); } catch { } sync(); apply(); dispatchEvent(new Event('kickoff-lang')); };
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => set(b.dataset.lang)));
  document.querySelector('#lang1')?.addEventListener('click', () => set(lang === 'fr' ? 'en' : 'fr'));
  sync(); apply();
  return { t, apply, set, missing, get lang() { return lang; } };
})();

{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // ── smoke behind the page ──
  const cv = document.querySelector('#smoke'), gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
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

  // ── newest version, straight from the file the app itself reads ──
  window.KNEWEST = fetch('https://raw.githubusercontent.com/samosdudz-boop/kickoff-updates/main/manifest.json').then(r => r.json()).then(m => {
    if (!/^\d+\.\d+\.\d+$/.test(m.version) || !/^https:\/\/raw\.githubusercontent\.com\/samosdudz-boop\/kickoff-updates\//.test(m.exe.url)) return null;
    const all = s => document.querySelectorAll(s);
    // the invite the staff set in the app; none there means the Discord is closed
    const dc = /^https:\/\/discord\.gg\/[\w-]{2,40}$/.test(m.discord || '') ? m.discord : ''; all('[data-discord]').forEach(e => { if (dc) e.href = dc; e.hidden = !dc; }); all('[data-discordbox]').forEach(e => e.hidden = !dc);
    all('[data-ver]').forEach(e => e.textContent = m.version); all('[data-dl]').forEach(e => e.href = m.exe.url); all('[data-size]').forEach(e => { e.textContent = (m.exe.size / 1e6).toFixed(1) + ' MB'; KT.apply(e); }); all('#sha').forEach(e => e.textContent = m.exe.sha256);
    return m;
  }).catch(() => null);
}
