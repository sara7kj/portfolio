/* Sara Aljaddou — portfolio interactions.
   No libraries: everything here is plain JavaScript, and every animation
   switches off for visitors who ask their system for reduced motion. */
(function () {
  'use strict';

  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const t = key => (window.I18N ? window.I18N.t(key) : key);
  const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => reduceMQ.matches;

  requestAnimationFrame(() => root.classList.add('ready'));

  /* ---------- Language ---------- */
  const langToggle = $('#langToggle');
  langToggle?.addEventListener('click', () => {
    window.I18N?.set(window.I18N.lang === 'ar' ? 'en' : 'ar');
  });

  /* ---------- Theme ---------- */
  const themeToggle = $('#themeToggle');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  let themeChoice = null;
  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'dark' || saved === 'light') themeChoice = saved;
  } catch (e) {}

  function applyTheme() {
    const dark = (themeChoice || (systemDark.matches ? 'dark' : 'light')) === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    themeToggle.setAttribute('aria-label', t(dark ? 'themeToLight' : 'themeToDark'));
    themeToggle.setAttribute('aria-pressed', String(dark));
    window.dispatchEvent(new Event('themechange'));
  }
  themeToggle.removeAttribute('data-i18n-attr'); // label depends on state, set here instead
  themeToggle.addEventListener('click', () => {
    themeChoice = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', themeChoice); } catch (e) {}
    applyTheme();
  });
  systemDark.addEventListener('change', () => { if (!themeChoice) applyTheme(); });
  applyTheme();

  /* ---------- Header: scrolled state + progress bar ---------- */
  const header = $('.site-header');
  const bar = $('.progress span');
  let ticking = false;
  function onScroll() {
    const y = scrollY;
    header.classList.toggle('scrolled', y > 8);
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menuToggle');
  const nav = $('#site-nav');
  menuBtn.removeAttribute('data-i18n-attr');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', t(open ? 'menuClose' : 'menuOpen'));
  }
  setMenu(false);
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener('click', e => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
  });

  /* ---------- Active section in the nav ---------- */
  const navLinks = new Map($$('a[href^="#"]', nav).map(a => [a.getAttribute('href').slice(1), a]));
  const sectionSpy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(a => a.classList.remove('active'));
      navLinks.get(entry.target.id)?.classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach((_, id) => { const s = document.getElementById(id); if (s) sectionSpy.observe(s); });

  /* ---------- Count-up numbers ---------- */
  function countUp(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const end = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || '0', 10);
    if (reduced()) { el.textContent = end.toFixed(dec); return; }
    const dur = 1300;
    const start = performance.now();
    function step(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (end * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Reveal on scroll ---------- */
  const revealer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('in');
      if (el.classList.contains('pipeline')) el.classList.add('run');
      $$('[data-count]', el).forEach(countUp);
      if (el.matches('[data-count]')) countUp(el);
      revealer.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal], .pipeline, .metrics, .figures, .stat-grid').forEach(el => revealer.observe(el));

  /* ---------- Spotlight that follows the cursor on project cards ---------- */
  if (matchMedia('(hover: hover)').matches) {
    $$('.project').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  /* ---------- Hero demo: replays the real NEXA query ---------- */
  const demo = $('.demo-card');
  if (demo) {
    const typed = $('.typed', demo);
    const text = typed.dataset.text;
    const scores = $$('.score', demo);
    let running = false, visible = true, timer;

    function wait(ms) { return new Promise(r => { timer = setTimeout(r, ms); }); }
    async function cycle() {
      if (running || reduced()) return;
      running = true;
      while (visible && !reduced()) {
        demo.classList.add('searching');
        scores.forEach(s => { s.textContent = '0.00'; delete s.dataset.counted; });
        typed.textContent = '';
        await wait(500);
        for (const ch of text) {
          if (!visible) break;
          typed.textContent += ch;
          await wait(70 + Math.random() * 60);
        }
        await wait(450);
        demo.classList.remove('searching');
        scores.forEach(countUp);
        await wait(6500);
      }
      running = false;
    }
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) cycle();
      else { typed.textContent = text; demo.classList.remove('searching'); }
    }, { threshold: 0.3 }).observe(demo);
  }

  /* ---------- Hero network canvas ---------- */
  const canvas = $('.hero-canvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const hero = canvas.parentElement;
    let w = 0, h = 0, dpr = 1, nodes = [], colors = {}, raf = 0, inView = true;
    const mouse = { x: -9999, y: -9999 };

    function readColors() {
      const cs = getComputedStyle(root);
      colors = {
        a: cs.getPropertyValue('--accent').trim(),
        b: cs.getPropertyValue('--teal').trim(),
        c: cs.getPropertyValue('--accent-2').trim(),
        line: cs.getPropertyValue('--accent').trim()
      };
    }
    function resize() {
      dpr = Math.min(2, devicePixelRatio || 1);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, Math.max(28, (w * h) / 16000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28,
        r: 1.2 + Math.random() * 1.8, k: i % 3
      }));
      draw();
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      const link = Math.min(150, w / 7);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x, dy = n.y - m.y, d = Math.hypot(dx, dy);
          if (d < link) {
            ctx.globalAlpha = (1 - d / link) * .22;
            ctx.strokeStyle = colors.line; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
          }
        }
        const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (md < 170) {
          ctx.globalAlpha = (1 - md / 170) * .55;
          ctx.strokeStyle = colors.b; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      for (const n of nodes) {
        ctx.globalAlpha = .75;
        ctx.fillStyle = n.k === 0 ? colors.a : n.k === 1 ? colors.b : colors.c;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function tick() {
      for (const n of nodes) {
        const dx = mouse.x - n.x, dy = mouse.y - n.y, d = Math.hypot(dx, dy);
        if (d < 170 && d > 1) { n.vx += dx / d * .012; n.vy += dy / d * .012; }
        n.vx *= .985; n.vy *= .985;
        const sp = Math.hypot(n.vx, n.vy);
        if (sp < .12) { n.vx += (Math.random() - .5) * .04; n.vy += (Math.random() - .5) * .04; }
        n.x += n.vx; n.y += n.vy;
        if (n.x < -10) n.x = w + 10; else if (n.x > w + 10) n.x = -10;
        if (n.y < -10) n.y = h + 10; else if (n.y > h + 10) n.y = -10;
      }
      draw();
      raf = requestAnimationFrame(tick);
    }
    function start() { if (!raf && inView && !reduced() && !document.hidden) raf = requestAnimationFrame(tick); }
    function stop() { cancelAnimationFrame(raf); raf = 0; }

    readColors(); resize();
    hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
    addEventListener('themechange', () => { readColors(); draw(); });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    reduceMQ.addEventListener('change', () => (reduced() ? stop() : start()));
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; inView ? start() : stop(); }).observe(hero);
    start();
  }

  /* ---------- Gallery: arrow buttons + image lightbox ---------- */
  $$('.gallery-nav [data-scroll]').forEach(btn => {
    btn.addEventListener('click', () => {
      const strip = btn.closest('.gallery-block').querySelector('.gallery-mobile');
      const dir = parseInt(btn.dataset.scroll, 10) * (root.dir === 'rtl' ? -1 : 1);
      strip.scrollBy({ left: dir * strip.clientWidth * .8, behavior: reduced() ? 'auto' : 'smooth' });
    });
  });

  const preview = $('#project-preview');
  const triggers = [];
  if (preview && typeof preview.showModal === 'function') {
    const pImg = $('img', preview);
    const pCap = $('figcaption', preview);
    $('.preview-close', preview).addEventListener('click', () => preview.close());
    preview.addEventListener('click', e => { if (e.target === preview) preview.close(); });
    $$('.gallery-block img').forEach(img => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'preview-trigger';
      img.before(b); b.append(img);
      triggers.push([b, img]);
      b.addEventListener('click', () => {
        pImg.src = img.currentSrc || img.src;
        pImg.alt = img.alt;
        pCap.textContent = img.alt;
        preview.showModal();
      });
    });
  }
  function labelTriggers() { triggers.forEach(([b, img]) => b.setAttribute('aria-label', t('enlarge') + img.alt)); }
  labelTriggers();

  /* ---------- Skills marquee ---------- */
  const skills = $('#skills');
  const motionBtn = $('.skills-motion-toggle', skills);
  let skillsPaused = false;
  $$('.marquee-track', skills).forEach(list => {
    // <ul> of skills -> two copies side by side, so the loop is seamless
    const track = document.createElement('div');
    track.className = 'marquee-track';
    list.className = 'marquee-group';
    list.replaceWith(track);
    const copy = list.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    track.append(list, copy);
  });
  function updateSkills() {
    const motion = !reduced();
    skills.classList.toggle('skills-motion', motion);
    skills.classList.toggle('no-motion', !motion);
    skills.classList.toggle('skills-paused', skillsPaused);
    motionBtn.hidden = !motion;
    motionBtn.textContent = t(skillsPaused ? 'resumeAnim' : 'pauseAnim');
    motionBtn.setAttribute('aria-pressed', String(skillsPaused));
  }
  motionBtn.addEventListener('click', () => { skillsPaused = !skillsPaused; updateSkills(); });
  reduceMQ.addEventListener('change', updateSkills);
  updateSkills();

  /* ---------- Certification filters ---------- */
  const filterBtns = $$('.cert-filters [data-filter]');
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filterBtns.forEach(b => { const on = b === btn; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
    $$('.cert').forEach(c => c.classList.toggle('dim', f !== 'all' && !c.dataset.tags.split(' ').includes(f)));
  }));

  /* ---------- Contact form (sends without leaving the page) ---------- */
  const form = $('.contact-form');
  const status = $('.form-status', form);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = $('button[type="submit"]', form);
    btn.disabled = true;
    status.className = 'form-status';
    status.textContent = t('sending');
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.textContent = t('sent');
    } catch (err) {
      status.classList.add('err');
      status.textContent = t('sendErr');
    } finally {
      btn.disabled = false;
    }
  });

  /* ---------- Copy email ---------- */
  const copyBtn = $('.copy-email');
  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      copyBtn.textContent = t('copied');
      setTimeout(() => { copyBtn.textContent = t('copy'); }, 1800);
    } catch (e) {
      location.href = 'mailto:' + copyBtn.dataset.email;
    }
  });

  /* ---------- Live GitHub details on each project ---------- */
  const ghEls = $$('.gh-meta[data-repo]');
  const ghData = {};
  function renderGh() {
    ghEls.forEach(el => {
      const d = ghData[el.dataset.repo];
      if (!d) return;
      const parts = [];
      if (d.language) parts.push(`● ${d.language}`);
      if (d.stargazers_count > 0) parts.push(`★ ${d.stargazers_count} ${t('stars')}`);
      el.textContent = parts.join('  ·  ');
    });
  }
  ghEls.forEach(async el => {
    const repo = el.dataset.repo;
    const key = 'gh2:' + repo;
    try {
      let data = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (!data) {
        const res = await fetch(`https://api.github.com/repos/${repo}`, { headers: { Accept: 'application/vnd.github+json' } });
        if (!res.ok) return;
        const j = await res.json();
        data = { stargazers_count: j.stargazers_count, language: j.language };
        try { sessionStorage.setItem(key, JSON.stringify(data)); } catch (e) {}
      }
      ghData[repo] = data;
      renderGh();
    } catch (e) { /* offline or rate-limited: just leave it empty */ }
  });

  /* ---------- Re-label dynamic text when the language changes ---------- */
  document.addEventListener('langchange', () => {
    applyTheme();
    setMenu(nav.classList.contains('open'));
    updateSkills();
    labelTriggers();
    renderGh();
    if (copyBtn) copyBtn.textContent = t('copy');
  });
})();

/* Case-study navigation and local-only educational demonstrations. */
(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  const dialog=$('case-dialog'), store=$('case-store'), content=$('case-dialog-content');
  if(dialog && store && content && typeof dialog.showModal==='function'){
    let active=null, returnFocus=null, fromHistory=false;
    const restore=()=>{if(active){store.append(active);active=null;}};
    const openCase=(id,trigger)=>{
      const article=$(id);
      if(!article || !article.matches('.project')) return false;
      if(active===article && dialog.open)return true;
      restore();active=article;
      returnFocus=trigger||document.querySelector('.work-card[href="#'+id+'"]');
      content.append(article);article.classList.add('in');
      article.querySelectorAll('.pipeline,.metrics,.figures').forEach(el=>el.classList.add('in'));
      if(!dialog.open)dialog.showModal();
      dialog.scrollTop=0;dialog.querySelector('.case-close').focus();
      return true;
    };
    document.querySelectorAll('.work-card').forEach(link=>link.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      if(openCase(link.hash.slice(1),link)){
        event.preventDefault();
        if(location.hash!==link.hash)history.pushState(null,'',link.hash);
      }
    }));
    function matchHash(){
      if(openCase(location.hash.slice(1)))return;
      if(dialog.open){fromHistory=true;dialog.close();}
    }
    window.addEventListener('hashchange',matchHash);
    window.addEventListener('popstate',matchHash);
    dialog.querySelector('.case-close').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
    dialog.addEventListener('close',()=>{
      const id=active?.id;
      restore();
      if(!fromHistory && id && location.hash==='#'+id)history.replaceState(null,'','#projects');
      fromHistory=false;
      returnFocus?.focus({preventScroll:true});
    });
    matchHash();
  }
  const L=(en,ar)=>document.documentElement.lang==='ar'?ar:en;
  function render(el,title,detail,kind){
    el.className='lab-result'+(kind?' '+kind:'');
    const strong=document.createElement('strong');strong.textContent=title;
    const desc=document.createElement('span');desc.textContent=detail;
    el.replaceChildren(strong,desc);
  }
  if (!$('lab-validate') || !$('lab-request')) return;
  let quality=null;
  function qualityRender(){
    const el=$('lab-quality-result');
    if(!quality){render(el,L('Ready to validate','جاهز للتحقق'),L('Edit the sample record or try marking it as a duplicate.','عدّل السجل التجريبي أو حدده كسجل مكرر.'));return;}
    const issues=[];
    if(quality.product)issues.push(L('Missing product description','وصف المنتج مفقود'));
    if(quality.customer)issues.push(L('Missing customer ID','رقم العميل مفقود'));
    if(quality.price)issues.push(L('Unit price must be greater than zero','سعر الوحدة يجب أن يكون أكبر من صفر'));
    if(quality.duplicate)issues.push(L('Duplicate record','سجل مكرر'));
    render(el,issues.length?L('FAIL · Quarantined','مرفوض · معزول'):L('PASS · Trusted record','مقبول · سجل موثوق'),issues.length?issues.join(' · '):L('All four quality checks passed.','تم اجتياز فحوصات الجودة الأربعة.'),issues.length?'fail':'pass');
  }
  $('lab-validate').addEventListener('click',()=>{
    const price=Number($('lab-price').value);
    quality={product:!$('lab-product').value.trim(),customer:!$('lab-customer').value.trim(),price:!$('lab-price').value.trim()||!Number.isFinite(price)||price<=0,duplicate:$('lab-duplicate').checked};
    qualityRender();
  });
  ['lab-product','lab-customer','lab-price','lab-duplicate'].forEach(id=>$(id).addEventListener('input',()=>{quality=null;qualityRender();}));
  let state='idle',notice='idle';
  const messages={
    idle:['Awaiting request','بانتظار الطلب','No project change has been made.','لم يتم تغيير حالة المشروع.'],
    pending:['Pending approval','بانتظار الموافقة','Request saved. No project change has occurred. Switch to Director to approve.','تم حفظ الطلب دون تغيير المشروع. اختَر المدير المخوّل للموافقة.'],
    wrongSubmit:['Request denied','رُفض الطلب','Select Manager to submit the sample request.','اختَر المدير لإرسال الطلب التجريبي.'],
    noPending:['Execution blocked','التنفيذ محظور','A pending request is required.','يجب وجود طلب قيد المراجعة.'],
    self:['Execution blocked','التنفيذ محظور','The requester cannot approve their own request. A director is required.','لا يمكن لمقدم الطلب اعتماد طلبه. يلزم مدير مخوّل.'],
    done:['Approved · Executed','تم الاعتماد والتنفيذ','Project status changed only in this simulation.','تم تغيير حالة المشروع داخل المحاكاة فقط.'],
    already:['Request already exists','الطلب موجود مسبقًا','Reset the demo before starting a new request.','أعد ضبط المحاكاة قبل بدء طلب جديد.']
  };
  function approvalRender(){
    const m=messages[notice];
    render($('lab-approval-result'),L(m[0],m[1]),L(m[2],m[3]),notice==='done'?'pass':['wrongSubmit','noPending','self','already'].includes(notice)?'fail':'');
    $('lab-request-state').className='lab-step'+(state!=='idle'?' done':'');
    $('lab-approve-state').className='lab-step'+(state==='done'?' done':state==='pending'?' pending':'');
    $('lab-exec-state').className='lab-step'+(state==='done'?' done':'');
  }
  $('lab-request').addEventListener('click',()=>{if(state!=='idle')notice='already';else if($('lab-role').value!=='manager')notice='wrongSubmit';else {state='pending';notice='pending';}approvalRender();});
  $('lab-approve').addEventListener('click',()=>{if(state!=='pending')notice='noPending';else if($('lab-role').value!=='director')notice='self';else {state='done';notice='done';}approvalRender();});
  $('lab-reset').addEventListener('click',()=>{state='idle';notice='idle';$('lab-role').value='manager';approvalRender();});
  document.addEventListener('langchange',()=>{qualityRender();approvalRender();});
  qualityRender();approvalRender();
})();
