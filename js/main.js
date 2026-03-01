/* ============================================================
   main.js  —  Dr. Richard S. Gunasekera Scientific Website
   Shared JavaScript: nav, footer, visit counter, interactions
   ============================================================ */

/* ── Detect page depth for correct relative paths ────────── */
const _path = window.location.pathname.replace(/\\/g, '/');
const _inSub = _path.includes('/research/');
const R = _inSub ? '../' : './';   // root-relative prefix

/* ── Navigation Template ─────────────────────────────────── */
function navHTML() {
  return `
<nav>
  <div class="nav-inner">
    <a class="nav-brand" href="${R}index.html">
      <span class="nb-name">Dr. Richard S. Gunasekera</span>
      <span class="nb-title">Research Professor · Biola University</span>
    </a>
    <button class="nav-burger" id="burger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
    <ul class="nav-links" id="navLinks">
      <li><a href="${R}index.html">Home</a></li>
      <li><a href="${R}about.html">About</a></li>
      <li class="nav-drop" id="resDrop">
        <a href="${R}research.html">Research</a>
        <ul class="drop-menu">
          <li><a href="${R}research/nanomedicine.html">🔬 Nanomedicine &amp; Nanomolecules, Nanoparticles &amp; Nanomachines</a></li>
          <li><a href="${R}research/covid.html">🦠 COVID-19 Epidemiology</a></li>
          <li><a href="${R}research/cancer.html">🎗️ Cancer Biology</a></li>
          <li><a href="${R}research/forensics.html">🔎 Forensic DNA Science</a></li>
          <li><a href="${R}research/genomics.html">🧬 Genomics &amp; Biochemical Genetics</a></li>
        </ul>
      </li>
      <li><a href="${R}publications.html">Publications</a></li>
      <li><a href="${R}team.html">Team</a></li>
      <li><a href="${R}contact.html">Contact</a></li>
    </ul>
  </div>
</nav>`;
}

/* ── Footer Template ─────────────────────────────────────── */
function footerHTML() {
  return `
<footer>
  <div class="footer-inner">
    <div class="footer-grid">
      <div class="footer-brand">
        <h3>Dr. Richard S. Gunasekera</h3>
        <p>Research Professor of Science, Technology, Biological Sciences, Biochemistry &amp; Health at Biola University. Bridging faith and science through rigorous research in nanomedicine, genomics, cancer biology, and forensic science.</p>
        <p style="font-size:.82rem;color:rgba(255,255,255,.55);margin:.5rem 0 .25rem;">
          <a href="mailto:richard.guna@biola.edu" style="color:rgba(255,255,255,.7);">richard.guna@biola.edu</a>
        </p>
        <p style="font-size:.82rem;color:rgba(255,255,255,.55);margin:0 0 1rem;">
          <a href="mailto:richgun01@gmail.com" style="color:rgba(255,255,255,.7);">richgun01@gmail.com</a>
        </p>
        <div class="footer-socials">
          <a href="https://www.linkedin.com/in/richard-gunasekera-a399b727/" target="_blank" rel="noopener" title="LinkedIn">in</a>
          <a href="https://www.researchgate.net/profile/Richard-Gunasekera" target="_blank" rel="noopener" title="ResearchGate">RG</a>
          <a href="https://loop.frontiersin.org/people/940202/overview" target="_blank" rel="noopener" title="Frontiers Loop">FL</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Research Areas</h4>
        <ul>
          <li><a href="${R}research/nanomedicine.html">Nanomedicine</a></li>
          <li><a href="${R}research/covid.html">COVID-19</a></li>
          <li><a href="${R}research/cancer.html">Cancer Biology</a></li>
          <li><a href="${R}research/forensics.html">Forensic Science</a></li>
          <li><a href="${R}research/genomics.html">Genomics</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Site</h4>
        <ul>
          <li><a href="${R}index.html">Home</a></li>
          <li><a href="${R}about.html">About</a></li>
          <li><a href="${R}publications.html">Publications</a></li>
          <li><a href="${R}team.html">Team</a></li>
          <li><a href="${R}contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Affiliations</h4>
        <ul>
          <li><a href="https://www.biola.edu" target="_blank" rel="noopener">Biola University</a></li>
          <li><a href="https://www.rice.edu" target="_blank" rel="noopener">Rice University</a></li>
          <li><a href="https://www.discovery.org" target="_blank" rel="noopener">Discovery Institute</a></li>
          <li><a href="https://www.wciu.edu" target="_blank" rel="noopener">William Carey Int'l</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; ${new Date().getFullYear()} Dr. Richard S. Gunasekera. All rights reserved.</span>
      <span>Biola University &nbsp;·&nbsp; La Mirada, California</span>
    </div>
  </div>
</footer>`;
}

/* ── Visit Counter Widget ─────────────────────────────────── */
function vcHTML() {
  return `
<div class="vc-wrap" id="vcWrap">
  <div class="vc-panel" id="vcPanel">
    <h4>📊 Site Visit Analytics</h4>
    <div class="vc-row"><span class="lbl">Total Visits</span><span class="val" id="vcTotal">—</span></div>
    <div class="vc-row"><span class="lbl">Today</span><span class="val" id="vcToday">—</span></div>
    <div class="vc-row"><span class="lbl">This Page</span><span class="val" id="vcPage">—</span></div>
    <div class="vc-row"><span class="lbl">Last Visit</span><span class="val" id="vcLast" style="font-size:.72rem">—</span></div>
    <p class="vc-note">Tracked locally · Integrate <a href="https://www.goatcounter.com" target="_blank" style="color:var(--gold-bright)">GoatCounter</a> for live hosted stats</p>
  </div>
  <div class="vc-btn" id="vcBtn" title="Site visit counter">
    <span>👁</span>
    <span>Visits: <span class="vc-count" id="vcBadge">…</span></span>
  </div>
</div>`;
}

function initVC() {
  const today = new Date().toISOString().split('T')[0];
  const page  = window.location.pathname || '/';
  let d = JSON.parse(localStorage.getItem('rsg_vc') || '{}');
  if (!d.total)  d.total  = 0;
  if (!d.dates)  d.dates  = {};
  if (!d.pages)  d.pages  = {};
  d.total += 1;
  d.dates[today] = (d.dates[today] || 0) + 1;
  d.pages[page]  = (d.pages[page]  || 0) + 1;
  d.last = new Date().toLocaleString();
  localStorage.setItem('rsg_vc', JSON.stringify(d));

  document.getElementById('vcBadge').textContent = d.total.toLocaleString();
  document.getElementById('vcTotal').textContent  = d.total.toLocaleString();
  document.getElementById('vcToday').textContent  = (d.dates[today] || 0).toLocaleString();
  document.getElementById('vcPage').textContent   = (d.pages[page]  || 0).toLocaleString();
  document.getElementById('vcLast').textContent   = d.last;

  const btn   = document.getElementById('vcBtn');
  const panel = document.getElementById('vcPanel');
  btn.addEventListener('click', e => { e.stopPropagation(); panel.classList.toggle('open'); });
  document.addEventListener('click', () => panel.classList.remove('open'));
  panel.addEventListener('click', e => e.stopPropagation());
}

/* ── Mobile Nav ─────────────────────────────────────────── */
function initNav() {
  const burger = document.getElementById('burger');
  const links  = document.getElementById('navLinks');
  const drop   = document.getElementById('resDrop');
  if (!burger) return;

  burger.addEventListener('click', () => links.classList.toggle('open'));

  // Mobile dropdown toggle
  if (drop) {
    drop.querySelector('a').addEventListener('click', e => {
      if (window.innerWidth <= 920) { e.preventDefault(); drop.classList.toggle('open'); }
    });
  }

  // Close nav on outside click
  document.addEventListener('click', e => {
    if (!burger.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
    }
  });

  // Active link highlight
  const cur = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href && cur.endsWith(href.replace(/^.*\//, '')) && href !== `${R}index.html`) {
      a.classList.add('active');
    }
    if ((cur.endsWith('index.html') || cur.endsWith('/')) && href === `${R}index.html`) {
      a.classList.add('active');
    }
  });
}

/* ── Back to Top ────────────────────────────────────────── */
function initBTT() {
  const btn = document.createElement('button');
  btn.className = 'btt'; btn.innerHTML = '↑'; btn.title = 'Back to top';
  document.body.appendChild(btn);
  window.addEventListener('scroll', () => btn.classList.toggle('visible', scrollY > 380), { passive: true });
  btn.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Publication Filter ─────────────────────────────────── */
function initPubFilter() {
  const btns  = document.querySelectorAll('.f-btn');
  const items = document.querySelectorAll('.pub-item');
  if (!btns.length) return;
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const f = b.dataset.filter;
    items.forEach(i => i.style.display = (f === 'all' || i.dataset.cat === f) ? '' : 'none');
  }));
}

/* ── Accordion ──────────────────────────────────────────── */
function initAccordion() {
  document.querySelectorAll('.acc-hd').forEach(hd => {
    hd.addEventListener('click', () => {
      const wasOpen = hd.classList.contains('open');
      document.querySelectorAll('.acc-hd').forEach(h => {
        h.classList.remove('open');
        h.nextElementSibling?.classList.remove('open');
      });
      if (!wasOpen) { hd.classList.add('open'); hd.nextElementSibling?.classList.add('open'); }
    });
  });
}

/* ── Contact Form ───────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    const orig = btn.textContent;
    btn.textContent = '✓ Message Queued!';
    btn.disabled = true;
    btn.style.background = '#059669';
    setTimeout(() => {
      btn.textContent = orig; btn.disabled = false; btn.style.background = '';
      form.reset();
    }, 3500);
  });
}

/* ── Scroll Reveal ──────────────────────────────────────── */
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ── Init ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Inject nav
  const np = document.getElementById('nav-ph');
  if (np) { np.innerHTML = navHTML(); initNav(); }

  // Inject footer
  const fp = document.getElementById('footer-ph');
  if (fp) fp.innerHTML = footerHTML();

  // Visit counter
  const vp = document.getElementById('vc-ph');
  if (vp) { vp.innerHTML = vcHTML(); initVC(); }

  initBTT();
  initPubFilter();
  initAccordion();
  initContactForm();
  initReveal();
});
