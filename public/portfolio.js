'use strict';
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let storedMotion = null;
try { storedMotion = localStorage.getItem('ms-motion'); } catch {}
let motion = !reduced.matches && storedMotion !== 'off';
const toggle = $('.motion-toggle');
function setMotion(value) {
  motion = value && !reduced.matches;
  document.documentElement.classList.toggle('motion-off', !motion);
  toggle.setAttribute('aria-pressed', String(motion));
  $('.motion-label').textContent = motion ? 'Motion on' : 'Motion off';
  toggle.setAttribute('aria-label', motion ? 'Turn animation off' : 'Turn animation on');
  requestAnimationFrame(() => { updateFilmTarget(); renderFilm(true); });
  toggle.title = reduced.matches ? 'Reduced motion follows your device setting' : 'Toggle animation';
  if (!motion) {
    $('.sculpture').style.transform = '';
    $('.identity-outline').style.translate = '';
    $('.contact-orbit').style.translate = '';
    $$('.project-window, .map-panel, .corporate-art').forEach(el => el.style.translate = '');
    $$('[data-tilt]').forEach(el => el.style.transform = '');
  }
}
setMotion(motion);
toggle.addEventListener('click', () => { setMotion(!motion); try { localStorage.setItem('ms-motion', motion ? 'on' : 'off'); } catch {} });
reduced.addEventListener('change', () => setMotion(!reduced.matches));
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js-ready');
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); reveal.unobserve(entry.target); }
  }), { threshold: .08 });
  $$('.reveal').forEach(el => reveal.observe(el));
  const sections = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) $$('.desktop-nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + entry.target.id));
  }), { rootMargin: '-20% 0px -50% 0px' });
  $$('main>section[id]').forEach(el => sections.observe(el));
}
const scene = $('.scene');
const sculpture = $('.sculpture');
let targetX = -18, targetY = -28, currentX = -18, currentY = -28;
let pointerActive = false, sceneVisible = true, frame = 0;
const finePointer = matchMedia('(pointer:fine)');
scene.addEventListener('pointermove', e => {
  if (!motion || !finePointer.matches) return;
  const r = scene.getBoundingClientRect();
  targetY = -28 + ((e.clientX - r.left) / r.width - .5) * 40;
  targetX = -18 - ((e.clientY - r.top) / r.height - .5) * 30;
  pointerActive = true;
});
scene.addEventListener('pointerleave', () => { targetX = -18; targetY = -28; pointerActive = false; });
scene.addEventListener('keydown', e => {
  if (!motion || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
  e.preventDefault(); pointerActive = true;
  if (e.key === 'ArrowLeft') targetY -= 12;
  if (e.key === 'ArrowRight') targetY += 12;
  if (e.key === 'ArrowUp') targetX -= 10;
  if (e.key === 'ArrowDown') targetX += 10;
  targetX = Math.max(-55, Math.min(35, targetX));
});
scene.addEventListener('blur', () => { targetX = -18; targetY = -28; pointerActive = false; });
if ('IntersectionObserver' in window) {
  new IntersectionObserver(entries => { sceneVisible = entries[0].isIntersecting; }).observe(scene);
}

const film = $('.film-scroll');
const filmStage = $('.film-stage');
const filmPanels = $$('.film-chapter');
const filmJumps = $$('[data-film-jump]');
let filmTarget = 0, filmCurrent = 0, filmTurn = 0, filmPitch = 0;
let filmInView = true, filmChapter = -1;
const clamp = (x, a=0, b=1) => Math.max(a, Math.min(b, x));
const smooth = x => { x=clamp(x);return x*x*(3-2*x); };
const lerp = (a,b,t) => a+(b-a)*t;
const filmPoses = [
  {x:0,y:0,scale:1,turn:0,pitch:0,explode:0},
  {x:-48,y:-2,scale:.9,turn:125,pitch:18,explode:18},
  {x:0,y:0,scale:.82,turn:265,pitch:5,explode:105},
  {x:-48,y:-1,scale:.94,turn:380,pitch:-12,explode:0},
  {x:1,y:0,scale:1.08,turn:720,pitch:5,explode:0},
  {x:8,y:0,scale:1.3,turn:745,pitch:0,explode:0}
];
function updateFilmTarget() {
  const r = film.getBoundingClientRect();
  const range = Math.max(1, film.offsetHeight - innerHeight);
  filmTarget = clamp(-r.top / range);
  filmInView = r.top < innerHeight && r.bottom > 0;
}
function renderFilm(force=false) {
  if (!motion) {
    filmPanels.forEach(el=>{el.inert=false;el.removeAttribute('aria-hidden');});
    filmStage.style.removeProperty('--explode');
    return;
  }
  if (!filmInView && !force) return;
  filmCurrent = force ? filmTarget : lerp(filmCurrent, filmTarget, .11);
  if (Math.abs(filmCurrent-filmTarget)<.0001) filmCurrent=filmTarget;
  const p=filmCurrent, t=Math.min(4.9999,p*5), i=Math.floor(t), local=t-i;
  const blend=i===4 ? 0 : smooth((local-.63)/.37);
  const chapter = blend > .5 ? Math.min(4,i+1) : i;
  if(chapter!==filmChapter || force) {
    filmChapter=chapter;
    filmPanels.forEach((el,n)=>{el.inert=n!==chapter;el.setAttribute('aria-hidden',String(n!==chapter));el.classList.toggle('is-current',n===chapter);});
    filmJumps.forEach((el,n)=>{if(n===chapter)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
    const names=['THE CONNECTED MIND','CONNECTIONS THAT SPARK','A NETWORK OF IDEAS','SIGNALS BECOME SYSTEMS','FROM THOUGHT TO IMPACT'];
    const details=['Thought in motion. Signals within.','Every connection begins with curiosity.','Many pathways. One considered system.','Internal pathways. Connected thinking.','Thoughtful ideas, brought to life.'];
    $('.annotation-title').textContent=names[chapter];
    $('.annotation-sub').textContent=details[chapter];
  }
  const mobile=innerWidth<=600;
  filmPanels.forEach((el,n)=>{
    let alpha=0, enter=0;
    if(n===i){alpha=1-blend;enter=-blend;}
    if(n===i+1){alpha=blend;enter=1-blend;}
    el.style.opacity=alpha;
    el.style.visibility=alpha>.005?'visible':'hidden';
    el.style.transform=`translate3d(0,${mobile?0:-50}%,0) translate3d(${enter*(mobile?0:-35)}px,${enter*65}px,${-Math.abs(enter)*100}px)`;
    el.style.filter=`blur(${Math.abs(enter)*5}px)`;
  });
  const poseIndex=Math.min(4,Math.floor(p*5));
  const poseMix=smooth(p*5-poseIndex);
  const a=filmPoses[poseIndex],b=filmPoses[poseIndex+1];
  const x=lerp(a.x,b.x,blend), y=lerp(a.y,b.y,poseMix), scale=lerp(a.scale,b.scale,poseMix);
  $('.film-object').style.transform=`translate3d(${mobile?Math.sin(p*Math.PI*4)*4:x}vw,${mobile?0:y}svh,0) scale(${scale*(mobile?.94:1)})`;
  filmTurn=lerp(a.turn,b.turn,poseMix);
  filmPitch=lerp(a.pitch,b.pitch,poseMix);
  filmStage.style.setProperty('--explode',`${lerp(a.explode,b.explode,poseMix)}px`);
  $('.film-grid').style.transform=`perspective(700px) rotateX(${65-p*18}deg) rotateZ(${-20+p*55}deg) translateY(${-p*180}px)`;
  $('.film-atmosphere').style.transform=`translate3d(${-p*15}%,${p*12}%,0) scale(${1+p*.4})`;
  $('.film-ghost').style.transform=`translate3d(${-p*25}%,${p*70}px,0)`;
  $('.film-ghost').style.opacity=1-Math.sin(p*Math.PI)*.4;
  $('.film-annotation').style.transform=mobile?'none':`translateX(${x*.75}vw)`;
  filmJumps.forEach((el,n)=>el.style.setProperty('--chapter-fill',clamp(p*5-n)));
}
filmJumps.forEach((button,n)=>button.addEventListener('click',()=>{
  const top=film.getBoundingClientRect().top+scrollY;
  window.scrollTo({top:top+(film.offsetHeight-innerHeight)*(n/5+.035),behavior:motion?'smooth':'instant'});
}));

let lastTime = 0;
function animate(time) {
  frame = requestAnimationFrame(animate);
  if (!motion || document.hidden || time - lastTime < 28) return;
  lastTime = time;
  renderFilm();
  if (sceneVisible) {
    currentX += (targetX - currentX) * .07;
    currentY += (targetY - currentY) * .07;
    const drift = pointerActive ? 0 : Math.sin(time / 3400) * 4;
    const scrollDepth = Math.min(window.scrollY * .018, 12);
    sculpture.style.transform = 'none';
    $('#coord-x').textContent = Math.round(currentX);
    $('#coord-y').textContent = Math.round(currentY + drift);
  }
}
frame = requestAnimationFrame(animate);
let scheduled = false;
function updateScroll() {
  scheduled = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  $('.progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
  updateFilmTarget();
  if (!motion) { renderFilm(true); return; }
  $$('.project-window, .map-panel, .corporate-art').forEach(el => {
    const r = el.closest('.project-visual').getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) el.style.translate = `0 ${Math.max(-18, Math.min(18, (innerHeight * .5 - r.top - r.height * .5) * .045))}px`;
  });
  const about = $('.about-section').getBoundingClientRect();
  if (about.bottom > 0 && about.top < innerHeight) $('.identity-outline').style.translate = `0 ${(innerHeight * .5 - about.top) * -.05}px`;
  const contact = $('.contact-section').getBoundingClientRect();
  if (contact.bottom > 0 && contact.top < innerHeight) $('.contact-orbit').style.translate = `0 ${(innerHeight * .5 - contact.top) * -.12}px`;
}
addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); } }, { passive: true });
addEventListener('resize', updateScroll, { passive: true });
updateScroll();
renderFilm(true);
$$('[data-tilt]').forEach(card => {
  let tiltFrame;
  card.addEventListener('pointermove', e => {
    if (!motion || !finePointer.matches) return;
    cancelAnimationFrame(tiltFrame);
    tiltFrame = requestAnimationFrame(() => {
      const r = card.getBoundingClientRect();
      const y = ((e.clientX - r.left) / r.width - .5) * 3;
      const x = -((e.clientY - r.top) / r.height - .5) * 3;
      card.style.transform = `perspective(1400px) rotateX(${x}deg) rotateY(${y}deg)`;
    });
  });
  card.addEventListener('pointerleave', () => { cancelAnimationFrame(tiltFrame); card.style.transform = ''; });
});
const menu = $('.menu-toggle');
function closeMenu() { menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); $('#mobile-nav').hidden = true; }
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  $('#mobile-nav').hidden = !open;
});
$$('#mobile-nav a').forEach(a => a.addEventListener('click', closeMenu));
addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
const projects = {
  astc: { category:'ENTERPRISE ERP · ASTC', title:'One connected workspace.', intro:'At Arabian for Science and Technology Company, I lead front-end development of an enterprise ERP dashboard connecting Fleet, HR, and Compliance systems.', points:['Established a modular architecture for complex operational workflows.', 'Delivered real-time map tracking, incident reporting, trip scheduling, and interactive vector maps.', 'Implemented tracking workflows for vehicle, driver, and company licenses.', 'Built responsive Arabic / English interfaces with clear dashboards and analytical charts.', 'Established a production CI/CD pipeline for dependable releases.'] },
  samh: { category:'REAL ESTATE · SAMH', title:'Ownership from foundation to feature.', intro:'As Senior Front-End Developer at Samh, I took over front-end ownership after the Phase 1 launch and worked across the customer platform and its admin dashboard.', points:['Resolved production and pre-deployment issues across Nafath authentication, Moyasar payments, property submissions, and Fal license issuance.', 'Restructured the codebase with a modular architecture for maintainability and scale.', 'Built advanced map-based property search with dynamic filters, freehand drawing, and custom Saudi map visualizations.', 'Delivered advertiser profiles, real-time notifications, and an SEO-focused blog.', 'Led hospitality calendar features and Ministry of Tourism integration; mentored developers and conducted code reviews.'] },
  corporate: { category:'CORPORATE WEB · ASTC', title:'A connected corporate experience.', intro:'I built ASTC’s corporate website and integrated it with the internal admin dashboard and CMS, using a scalable, component-based architecture.', points:['Built a responsive bilingual Arabic / English experience.', 'Connected website content with the internal CMS and administration platform.', 'Organized the experience around reusable components and scalable application foundations.'], link:'https://astc.com.sa' },
  commerce: { category:'COMMERCE & LEARNING', title:'Different products. Shared foundations.', intro:'Across Hmaserv, YouLearnt, and freelance work, I contributed to a range of commerce, learning, and content platforms.', points:['Cezma: built a multi-role commerce application with a focus on performance, discoverability, and clear workflows. Features included chat, real-time notifications, payments, 2FA, and administration.', 'Market BFF: contributed to a customizable storefront platform for businesses to launch and manage their online presence.', 'Fekraprint: refactored and extended an e-commerce application to improve maintainability and customer experience.', 'YouLearnt: developed a multilingual learning platform and improved video streaming, notifications, stability, and SEO.', 'Maintained production applications across varied stacks, addressing bugs, performance, and usability.'] }
};
const dialog = $('#project-dialog');
let lastProjectButton = null;
$$('[data-project]').forEach(button => button.addEventListener('click', () => {
  const p = projects[button.dataset.project];
  lastProjectButton = button;
  $('#dialog-category').textContent = p.category;
  $('#dialog-title').textContent = p.title;
  $('#dialog-intro').textContent = p.intro;
  $('#dialog-points').replaceChildren(...p.points.map(text => { const li = document.createElement('li'); li.textContent = text; return li; }));
  $('#dialog-link').hidden = !p.link;
  if (p.link) $('#dialog-link').href = p.link;
  else $('#dialog-link').removeAttribute('href');
  dialog.showModal(); document.body.classList.add('dialog-open');
}));
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  const r = dialog.getBoundingClientRect();
  if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
});
dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); lastProjectButton?.focus({ preventScroll: true }); });
$('.copy-email').addEventListener('click', async () => {
  const status = $('.copy-status');
  try { await navigator.clipboard.writeText('mustafasaied749@gmail.com'); status.textContent = 'Email copied.'; }
  catch { status.textContent = 'Email: mustafasaied749@gmail.com'; }
  setTimeout(() => status.textContent = '', 5000);
});
$('#year').textContent = new Date().getFullYear();
function updateClock() { try { $('.clock').textContent = new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Cairo'}).format(new Date()); } catch {} }
updateClock(); setInterval(updateClock,60000);
