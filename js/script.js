/* ---------- Projects: edit this list to add or change work ---------- */
const GH = 'https://github.com/Firuz-Ahmmed/';
const projects = [
  { name: 'Laravel + Vue', type: 'Full stack', title: 'Laravel 11 and Vue 3 CRUD', img: 'laravel-vue.webp', url: GH + 'Laravel11-With-Vuejs3',
    text: 'A working setup for using Vue 3 as the front end of a Laravel 11 application, shown through a small posts manager.', tools: 'Laravel, Vue.js' },
  { name: 'Todo', type: 'API', title: 'Todo list with JWT', img: 'todo-jwt.svg', url: GH + 'PHP-Laravel/tree/main/Module-21/Assignment/TodoWithJWT',
    text: 'A task list with token-based sign-in.', tools: 'Laravel, JWT, Postman' },
  { name: 'Bidding', type: 'Web app', title: 'Online bidding system', img: 'bidding.svg', url: GH + 'Online-bidding-System',
    text: 'An auction site where people list products and bid on them.', tools: 'PHP, MySQL, jQuery, Bootstrap' },
  { name: 'Employees', type: 'Web app', title: 'Employee register', img: 'employee.svg', url: GH + 'WebAPI_MVC_Entity_CRUD',
    text: 'Employee records managed through an MVC front end and a Web API.', tools: 'ASP.NET MVC, Entity Framework, SQL Server' },
  { name: 'Garments', type: 'ERP', title: 'Garments ERP', img: 'garments-erp.svg', url: 'http://www.nextit.com.bd/garments.html',
    text: 'An ERP for the textile industry, worked on at Next IT.', tools: 'ASP.NET MVC, Web API, AngularJS, MySQL' },
  { name: 'Soil', type: 'IoT', title: 'Soil disease detection', img: 'soil.svg', url: 'http://dspace.ewubd.edu/handle/123456789/2598',
    text: 'Thesis project: temperature, pH and moisture sensors reporting to an Android app.', tools: 'Embedded sensors, Java, thinger.io' },
  { name: 'Grocery', type: 'Frontend', title: 'Grocery list', img: 'grocery.svg', url: GH + 'GroceryList-VueJS',
    text: 'A simple shopping list built with Vue.', tools: 'Vue.js, Bootstrap' },
];

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Build repeated markup ---------- */
$('.work-grid').innerHTML = projects.map(p => `
  <a class="card" href="${p.url}" target="_blank" rel="noopener">
    <div class="card-img"><img src="images/projects/${p.img}" alt="" loading="lazy"></div>
    <div class="card-body"><h3>${p.title}<svg aria-hidden="true"><use href="#arrow"/></svg></h3><p>${p.text}</p><small>${p.tools}</small></div>
  </a>`).join('');

$$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
$$('[data-split]').forEach(el => { el.innerHTML = [...el.textContent].map(c => `<span>${c}</span>`).join(''); });
$$('[data-lines]').forEach(el => { el.innerHTML = `<span class="clip"><span>${el.textContent}</span></span>`; });
$('.statement').innerHTML = $('.statement').textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
$('.marquee-track').innerHTML += $('.marquee-track').innerHTML;

const xs = ['var(--m)', '34.6%', '65.4%', 'calc(100% - var(--m))'];
const ys = ['var(--head)', '36%', '67%'];
$('.grid-lines').innerHTML =
  xs.map(x => `<i class="v" style="left:${x}"></i>`).join('') +
  ys.map(y => `<i class="h" style="top:${y}"></i>`).join('') +
  xs.flatMap(x => ys.map(y => `<b style="left:${x};top:${y}"></b>`)).join('');

/* ---------- Menu and header ---------- */
const menu = $('#menu'), burger = $('.burger'), header = $('.header');
function setMenu(open) {
  root.classList.toggle('menu-open', open);
  menu.inert = !open;
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
addEventListener('keydown', e => {
  if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); burger.focus(); }
});

let lastY = scrollY;
const navLinks = $$('.nav a');
const sections = navLinks.map(a => $(a.hash));
function onScroll() {
  const y = scrollY;
  header.classList.toggle('solid', y > innerHeight * 0.85);
  if (Math.abs(y - lastY) > 6) {
    header.classList.toggle('away', y > lastY && y > innerHeight * 0.5);
    lastY = y;
  }
  // The hero is sticky, so skip it and keep the last section that has been passed.
  let current = 0;
  sections.forEach((s, i) => { if (i && s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
  navLinks.forEach((a, i) => a.classList.toggle('active', i === current));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* The hero stays pinned, so #home has to scroll to the real top. */
$$('a[href="#home"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
}));

/* ---------- Hero project card ---------- */
const frame = $('.polaroid-img');
let shown = 0;
function showProject(i, animate) {
  const p = projects[i], img = new Image();
  img.alt = '';
  img.src = 'images/projects/' + p.img;
  frame.append(img);
  $('.p-name').textContent = p.name;
  $('.p-type').textContent = '/' + p.type;
  if (!animate) return;
  gsap.fromTo(img, { clipPath: 'inset(100% 0 0 0)', scale: 1.25 }, {
    clipPath: 'inset(0% 0 0 0)', scale: 1, duration: 1, ease: 'power4.inOut',
    onComplete: () => { while (frame.children.length > 1) frame.firstChild.remove(); },
  });
}
showProject(0, false);

/* ---------- Animation ---------- */
if (window.gsap && window.ScrollTrigger && !still) {
  gsap.registerPlugin(ScrollTrigger);

  setInterval(() => {
    if (document.hidden || scrollY > innerHeight) return;
    shown = (shown + 1) % projects.length;
    showProject(shown, true);
  }, 3200);

  // Intro
  const count = { n: 0 }, counter = $('.curtain-count');
  gsap.set('.portrait', { xPercent: -50, x: 0 });
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .to(count, { n: 100, duration: 0.9, ease: 'power2.inOut', onUpdate: () => { counter.textContent = Math.round(count.n); } })
    .to('.curtain', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' })
    .addLabel('in', '-=0.45')
    .from('.grid-lines .v', { scaleY: 0, duration: 1.3, stagger: 0.08 }, 'in')
    .from('.grid-lines .h', { scaleX: 0, duration: 1.3, stagger: 0.08 }, 'in')
    .from('.grid-lines b', { scale: 0, rotation: 180, duration: 0.7, stagger: 0.04 }, 'in+=0.5')
    .from('.ghost span', { yPercent: 110, duration: 1.2, stagger: 0.06 }, 'in+=0.1')
    .from('.portrait img', { yPercent: 35, scale: 1.12, autoAlpha: 0, duration: 1.5 }, 'in+=0.1')
    .from('.name span', { yPercent: 115, duration: 1.1, stagger: 0.07 }, 'in+=0.45')
    .from('.header > *', { y: -30, autoAlpha: 0, duration: 0.8, stagger: 0.08, clearProps: 'all' }, 'in+=0.5')
    .from('.tagline, .year', { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 'in+=0.7')
    .from('.polaroid', { xPercent: 130, rotation: 14, duration: 1.2 }, 'in+=0.6')
    .from('.talk', { yPercent: 150, duration: 1.1 }, 'in+=0.75');

  // Hero depth follows the pointer
  if (matchMedia('(hover: hover) and (min-width: 721px)').matches) {
    const layers = [['.portrait', 18], ['.ghost', -28], ['.polaroid', 34], ['.hero-name', -10]].map(([s, d]) => ({
      d,
      x: gsap.quickTo(s, 'x', { duration: 1.1, ease: 'power3' }),
      y: gsap.quickTo(s, 'y', { duration: 1.1, ease: 'power3' }),
    }));
    $('.hero').addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      layers.forEach(l => { l.x(x * l.d); l.y(y * l.d * 0.6); });
    });
  }

  // Hero drifts back while the page slides over it
  gsap.timeline({ scrollTrigger: { trigger: '.page', start: 'top bottom', end: 'top top', scrub: 0.6 } })
    .fromTo('.ghost', { xPercent: 0 }, { xPercent: -14, ease: 'none' }, 0)
    .fromTo('.portrait', { scale: 1 }, { scale: 1.1, ease: 'none' }, 0)
    .fromTo('.hero-name', { xPercent: 0 }, { xPercent: 12, ease: 'none' }, 0);

  // Statement lights up word by word
  gsap.fromTo('.statement span', { opacity: 0.16 }, {
    opacity: 1, stagger: 0.1, ease: 'none',
    scrollTrigger: { trigger: '.statement', start: 'top 82%', end: 'bottom 48%', scrub: true },
  });

  gsap.from('.about-photo', { clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: '.about-grid', start: 'top 75%' } });
  gsap.fromTo('.about-photo img', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.about-photo', scrub: true } });

  $$('.title .clip > span').forEach(el => gsap.from(el, {
    yPercent: 115, duration: 1.2, ease: 'power4.out',
    scrollTrigger: { trigger: el.closest('.title'), start: 'top 88%' },
  }));

  const rise = (sel, stagger = 0.1) => {
    gsap.set(sel, { y: 50, opacity: 0 });
    ScrollTrigger.batch(sel, {
      start: 'top 92%', once: true,
      onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1, stagger, ease: 'power3.out', clearProps: 'transform' }),
    });
  };
  rise('.about-body > *', 0.07);
  rise('.service');
  rise('.card');
  rise('.experience li');
  rise('.contact-side, #contactForm');

  $$('.arcs path').forEach(p => {
    const len = p.getTotalLength();
    gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, {
      strokeDashoffset: 0, ease: 'none',
      scrollTrigger: { trigger: '.contact', start: 'top 70%', end: 'top 0%', scrub: 1 },
    });
  });

  addEventListener('load', () => ScrollTrigger.refresh());
} else {
  $('.curtain').remove();
}

/* ---------- Contact form (EmailJS) ---------- */
const form = $('#contactForm'), formStatus = $('.form-status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = $('button', form);
  btn.disabled = true;
  formStatus.textContent = 'Sending…';
  try {
    if (!window.emailjs) throw new Error('EmailJS did not load');
    await emailjs.send('service_33x4atp', 'template_kw187dd', Object.fromEntries(new FormData(form)), { publicKey: 'm0MNsT9j2pKACrhmv' });
    form.reset();
    formStatus.textContent = 'Message sent. Thank you!';
  } catch (err) {
    console.error(err);
    formStatus.innerHTML = 'That didn’t send. Please message me on <a href="https://www.linkedin.com/in/firuz-ahmmed">LinkedIn</a> instead.';
  }
  btn.disabled = false;
});
