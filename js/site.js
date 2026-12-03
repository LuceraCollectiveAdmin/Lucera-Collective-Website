/* =========================================================
   Lucera Collective – gemensam meny, sidfot och interaktion
   Vill du ändra menyn eller kontaktuppgifterna? Gör det HÄR,
   så uppdateras alla sidor på en gång.
   ========================================================= */
const LC = {
  email: 'zebastian@luceracollective.com',
  instagram: 'https://www.instagram.com/luceracollective',
  menu: [
    { href: 'index.html', label: 'Hem' },
    { href: 'marknadsforing.html', label: 'Marknadsföring' },
    { href: 'ai.html', label: 'AI för företag' },
    { href: 'produktion.html', label: 'Musik' },
    { href: '#kontakt', label: 'Kontakt' }
  ]
};

(function () {
  const d = document, body = d.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  /* ---------- Bygg meny och sidfot ---------- */
  const menuItems = LC.menu.map((m, i) => {
    const cur = m.href.toLowerCase() === page ? ' aria-current="page"' : '';
    return `<li><a href="${m.href}"${cur}><small>0${i + 1}</small>${m.label}<span class="arrow">→</span></a></li>`;
  }).join('');

  body.insertAdjacentHTML('afterbegin', `
    <a class="lc-skip" href="#main">Hoppa till innehållet</a>
    <div class="lc-grain" aria-hidden="true"></div>
    <div class="lc-cursor" aria-hidden="true"><span></span></div><div class="lc-cursor-dot" aria-hidden="true"></div>
    <div class="lc-bar" id="lc-bar">
      <a href="index.html" class="lc-brand" aria-label="Lucera Collective – startsidan"><img src="images/favicon.png" alt="" width="34" height="34"><span>LUCERA</span></a>
      <div class="lc-bar-right">
        <button class="lc-pill lc-sound" type="button" aria-pressed="false" aria-label="Slå på ljud"><span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="lbl">Ljud</span></button>
        <button class="lc-pill lc-burger" type="button" aria-expanded="false" aria-controls="lc-menu"><span class="lbl">Meny</span><span class="lines" aria-hidden="true"><i></i><i></i></span></button>
      </div>
    </div>
    <nav class="lc-menu" id="lc-menu" aria-label="Huvudmeny" inert>
      <ol>${menuItems}</ol>
      <div class="lc-menu-foot">
        <div class="group"><a href="mailto:${LC.email}">${LC.email}</a><a href="${LC.instagram}" target="_blank" rel="noopener">Instagram ↗</a></div>
        <div class="group"><a href="konto.html">Mitt konto</a><a href="privacy.html">Integritet</a><a href="terms.html">Villkor</a></div>
        <span class="lc-live">Sverige · <span data-clock></span></span>
      </div>
    </nav>`);

  const footSlot = d.querySelector('[data-lc-footer]');
  if (footSlot) footSlot.outerHTML = `
    <footer class="lc-foot" id="kontakt"${footSlot.dataset.gl ? ` data-gl="${footSlot.dataset.gl}"` : ''}>
      <div class="lc-foot-top">
        <div>
          <p class="lc-foot-eyebrow">Kontakt</p>
          <p class="lc-foot-big lc-split" data-split>Ska ert företag synas? <em>Låt oss få det att lysa.</em></p>
        </div>
        <a class="lc-btn is-solid" href="mailto:${LC.email}" data-magnetic data-cursor="Mejla">Boka gratis samtal <span class="arr">→</span></a>
      </div>
      <form class="lc-form" action="https://formsubmit.co/${LC.email}" method="POST" data-reveal>
        <input type="hidden" name="_subject" value="Ny förfrågan via luceracollective.com">
        <input type="hidden" name="_next" value="https://luceracollective.com/tack.html">
        <input type="hidden" name="_template" value="table">
        <input type="text" name="_honey" class="lc-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <label><span>Namn</span><input name="namn" required autocomplete="name"></label>
        <label><span>E-post</span><input type="email" name="email" required autocomplete="email"></label>
        <label><span>Företag <small>(valfritt)</small></span><input name="foretag" autocomplete="organization"></label>
        <label><span>Det gäller</span><select name="galler">
          <option>Marknadsföring</option><option>Hemsida</option><option>AI-start</option><option>Musik</option><option>Annat</option></select></label>
        <label class="wide"><span>Berätta kort</span><textarea name="meddelande" rows="3" required></textarea></label>
        <div class="wide lc-form-foot"><small>Vi svarar inom två arbetsdagar. Läs hur vi hanterar uppgifter i vår <a href="privacy.html">integritetspolicy</a>.</small>
          <button class="lc-btn is-solid" type="submit">Skicka <span class="arr">→</span></button></div>
      </form>
      <div class="lc-foot-grid">
        <div><h4>Studio</h4><span>Lucera Collective</span><span class="lc-live" style="display:flex">Sverige · <span data-clock></span></span></div>
        <div><h4>Sidor</h4><a href="marknadsforing.html">Marknadsföring</a><a href="ai.html">AI för företag</a><a href="produktion.html">Musik</a><a href="blueprint.html">Blueprint</a></div>
        <div><h4>Följ</h4><a href="${LC.instagram}" target="_blank" rel="noopener">Instagram ↗</a><a href="mailto:${LC.email}">E-post</a></div>
        <div><h4>Konto</h4><a href="konto.html">Mitt konto</a><a href="privacy.html">Integritet</a><a href="terms.html">Villkor</a></div>
      </div>
      <div class="lc-foot-base"><span>© ${new Date().getFullYear()} Lucera Collective. Alla rättigheter förbehållna.</span><a href="#top" data-top>Till toppen ↑</a></div>
    </footer>`;
  if (!d.getElementById('main')) { const m = d.querySelector('main, .page-head, section'); if (m) m.id = m.id || 'main'; }

  /* ---------- Meny ---------- */
  const menu = d.getElementById('lc-menu'), burger = d.querySelector('.lc-burger');
  const setMenu = (open) => {
    body.classList.toggle('lc-menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.querySelector('.lbl').textContent = open ? 'Stäng' : 'Meny';
    open ? menu.removeAttribute('inert') : menu.setAttribute('inert', '');
    if (open) Sound.chime(2);
  };
  burger.addEventListener('click', () => setMenu(!body.classList.contains('lc-menu-open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Toppfältet: göms när du scrollar ner, syns när du scrollar upp ---------- */
  const bar = d.getElementById('lc-bar'); let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    bar.classList.toggle('is-solid', y > 40);
    bar.classList.toggle('is-hidden', y > 300 && y > lastY + 4);
    if (y < lastY - 4) bar.classList.remove('is-hidden');
    lastY = y;
  }, { passive: true });

  /* ---------- Klocka (svensk tid) ---------- */
  const tick = () => {
    const t = new Intl.DateTimeFormat('sv-SE', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Stockholm' }).format(new Date());
    d.querySelectorAll('[data-clock]').forEach(el => el.textContent = t);
  };
  tick(); setInterval(tick, 15000);

  /* ---------- Dela upp rubriker i ord för animation ---------- */
  d.querySelectorAll('[data-split]').forEach(el => {
    let i = 0;
    const walk = (node) => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = d.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = d.createElement('span'); w.className = 'w';
          const s = d.createElement('span'); s.textContent = part; s.style.setProperty('--i', i++);
          w.append(s); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(el); el.classList.add('lc-split');
  });

  /* ---------- Visa element när de scrollas in ---------- */
  const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  d.querySelectorAll('[data-reveal], [data-split]').forEach(el => io.observe(el));

  /* ---------- Till toppen ---------- */
  d.addEventListener('click', (e) => { if (e.target.closest('[data-top]')) { e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); } });

  /* ---------- Mjuk övergång mellan sidor ---------- */
  d.addEventListener('click', (e) => {
    const a = e.target.closest('a'); if (!a || reduce) return;
    const href = a.getAttribute('href') || '';
    if (a.target || e.metaKey || e.ctrlKey || e.shiftKey || href.startsWith('#') || href.startsWith('mailto:') || /^https?:/.test(href) || a.hasAttribute('download')) return;
    const url = new URL(href, location.href);
    if (url.pathname === location.pathname && url.hash) return;
    e.preventDefault(); body.classList.add('lc-leaving');
    setTimeout(() => { location.href = url.href; }, 320);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) body.classList.remove('lc-leaving'); });

  /* ---------- Egen muspekare + magnetiska knappar ---------- */
  if (fine && !reduce) {
    const c = d.querySelector('.lc-cursor'), dot = d.querySelector('.lc-cursor-dot'), lbl = c.querySelector('span');
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; d.documentElement.classList.add('lc-has-cursor'); dot.style.transform = `translate(${mx}px,${my}px)`; }, { passive: true });
    d.addEventListener('pointerleave', () => d.documentElement.classList.remove('lc-has-cursor'));
    addEventListener('pointerdown', () => c.classList.add('is-down')); addEventListener('pointerup', () => c.classList.remove('is-down'));
    (function loop() { cx += (mx - cx) * .18; cy += (my - cy) * .18; c.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
    d.addEventListener('pointerover', (e) => {
      const t = e.target.closest('[data-cursor], a, button'); if (!t) return;
      const label = t.dataset.cursor; c.classList.toggle('is-label', !!label); c.classList.toggle('is-hover', !label); lbl.textContent = label || '';
    });
    d.addEventListener('pointerout', (e) => { const t = e.target.closest('[data-cursor], a, button'); if (t && !t.contains(e.relatedTarget)) { c.classList.remove('is-label', 'is-hover'); } });

    d.querySelectorAll('[data-magnetic]').forEach(el => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transition = 'transform .6s var(--lc-ease)'; el.style.transform = ''; setTimeout(() => el.style.transition = '', 600); });
    });
  }

  /* ---------- Ljud: en mjuk ambient-matta som du styr med musen ---------- */
  const Sound = window.LCSound = (function () {
    let ctx, master, filter, on = false;
    const notes = [110, 164.81, 196, 246.94, 261.63]; // Am9
    const scale = [440, 493.88, 523.25, 659.25, 783.99, 880];
    function init() {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 700; filter.Q.value = 4; filter.connect(master);
      const lfo = ctx.createOscillator(), lfoGain = ctx.createGain(); lfo.frequency.value = .07; lfoGain.gain.value = 260; lfo.connect(lfoGain).connect(filter.frequency); lfo.start();
      notes.forEach((f, i) => [-6, 6].forEach(det => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = i === 0 ? 'triangle' : 'sawtooth'; o.frequency.value = f; o.detune.value = det;
        g.gain.value = i === 0 ? .09 : .025; o.connect(g).connect(filter); o.start();
      }));
      addEventListener('pointermove', (e) => { if (on) filter.frequency.setTargetAtTime(380 + (e.clientX / innerWidth) * 1500, ctx.currentTime, .3); }, { passive: true });
    }
    function set(v) {
      on = v; if (!ctx) init(); ctx.resume();
      master.gain.setTargetAtTime(on ? .5 : 0, ctx.currentTime, .6);
      d.querySelectorAll('.lc-sound').forEach(b => { b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Stäng av ljud' : 'Slå på ljud'); });
      try { sessionStorage.setItem('lc-sound', on ? '1' : '0'); } catch (e) {}
    }
    function chime(i = 0) {
      if (!on || !ctx) return;
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = 'sine'; o.frequency.value = scale[i % scale.length];
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + 1.6);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 1.7);
    }
    return { set, chime, get on() { return on; } };
  })();
  d.querySelectorAll('.lc-sound').forEach(b => b.addEventListener('click', () => Sound.set(!Sound.on)));
  let wanted = false; try { wanted = sessionStorage.getItem('lc-sound') === '1'; } catch (e) {}
  if (wanted) addEventListener('pointerdown', () => { if (!Sound.on) Sound.set(true); }, { once: true });
  d.addEventListener('pointerover', (e) => { const t = e.target.closest('[data-chime]'); if (t && !t.contains(e.relatedTarget)) Sound.chime(+t.dataset.chime || 0); });
})();
