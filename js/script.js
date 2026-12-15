const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

$('[data-year]').textContent = new Date().getFullYear();

/* Menu (small screens) */
const burger = $('.burger');
function setMenu(open) {
  root.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
burger.addEventListener('click', () => setMenu(!root.classList.contains('open')));
$('.nav').addEventListener('click', e => e.target.closest('a') && setMenu(false));
addEventListener('keydown', e => {
  if (e.key === 'Escape' && root.classList.contains('open')) { setMenu(false); burger.focus(); }
});

/* Header line, current section, and the sun setting as you scroll */
const links = $$('.nav a'), sun = $('.sun');
function onScroll() {
  $('.header').classList.toggle('lined', scrollY > 8);
  let current = null;
  links.forEach(a => { if ($(a.hash).getBoundingClientRect().top < innerHeight * 0.4) current = a; });
  links.forEach(a => a.classList.toggle('active', a === current));
  if (!still && scrollY < innerHeight) sun.style.transform = `translateY(${scrollY * 0.16}px)`;
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Reveal on scroll */
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -8% 0px' });
$$('.reveal').forEach(el => io.observe(el));

/* Contact form (EmailJS) */
const form = $('#contactForm'), formStatus = $('.form-status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = $('#contactForm button');
  btn.disabled = true;
  formStatus.textContent = 'Sending…';
  try {
    if (!window.emailjs) throw new Error('EmailJS did not load');
    await emailjs.send('service_33x4atp', 'template_kw187dd', Object.fromEntries(new FormData(form)), { publicKey: 'm0MNsT9j2pKACrhmv' });
    form.reset();
    formStatus.textContent = 'Message sent. Thank you! ありがとうございます。';
  } catch (err) {
    console.error(err);
    formStatus.innerHTML = 'That didn’t send. Please message me on <a href="https://www.linkedin.com/in/firuz-ahmmed">LinkedIn</a> instead.';
  }
  btn.disabled = false;
});
