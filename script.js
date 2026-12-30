const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

// skeleton loading
const breakImg = new Image();
breakImg.onload = breakImg.onerror = () => $('.break').classList.add('ok');
breakImg.src = 'https://images.pexels.com/photos/36544081/pexels-photo-36544081/free-photo-of-hydroponic-lettuce-cultivation-in-da-l-t.jpeg?auto=compress&cs=tinysrgb&w=1200';

const root = document.documentElement;
const critical = [...document.images].filter(img => !img.closest('.reel') || !img.previousElementSibling);
critical.forEach(img => img.loading = 'eager');
const ready = new Promise(done => {
  const started = Date.now();
  const check = setInterval(() => {
    const loaded = critical.every(img => img.complete) && $('.break').classList.contains('ok');
    if (!loaded && Date.now() - started < 15000) return;
    clearInterval(check);
    root.classList.remove('loading');
    done();
  }, 100);
});

// hamburger menu
const burger = $('.burger'), menu = $('.menu'), langBtn = $('.lang'), right = $('.right');
function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.onclick = () => setMenu(!menu.classList.contains('open'));
$$('.menu a').forEach(a => a.onclick = () => setMenu(false));
document.addEventListener('click', e => { if (!e.target.closest('nav')) setMenu(false); });

// language button
const mobile = matchMedia('(max-width: 700px)');
function placeLang() {
  (mobile.matches ? menu : right).append(langBtn);
  if (!mobile.matches) setMenu(false);
}
mobile.addEventListener('change', placeLang);
placeLang();

// about tabs
const texts = {
  en: [$('#tabText').innerHTML,
    'Smart Machines Help Farmers <br>Plant, Water And Harvest <br>With Less Effort And <br>Better Accuracy.',
    'Plant Science Supports <br>Healthier Crops, Safer Food <br>And New Natural <br>Medicines.'],
  id: ['Meski Teknologi Tani Maju, <br>Pertanian Tradisional Yang <br>Padat Karya Masih Belum <br>Efisien.',
    'Mesin Cerdas Membantu Petani <br>Menanam, Menyiram Dan Memanen <br>Lebih Ringan Dan <br>Lebih Akurat.',
    'Ilmu Tanaman Mendukung <br>Panen Sehat, Pangan Aman <br>Dan Obat Alami <br>Yang Baru.']
};
let tab = 0, lang = 'en';
$$('.tabs button').forEach((b, i) => b.onclick = () => {
  tab = i;
  $$('.tabs button').forEach(x => x.classList.toggle('on', x === b));
  $('#tabText').innerHTML = texts[lang][tab];
});

// language switch
function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  $$('[data-id]').forEach(el => {
    el.dataset.en ??= el.innerHTML;
    el.innerHTML = el.dataset[l];
  });
  $('#tabText').innerHTML = texts[l][tab];
  $('.cta input').placeholder = l === 'id' ? 'Alamat email' : 'Email address';
  $('#msg').textContent = '';
  $$('[data-to]').forEach(el => {
    if (el.textContent !== '0') el.textContent = (+el.dataset.to).toLocaleString(l === 'id' ? 'id-ID' : 'en-US');
  });
  try { localStorage.setItem('lang', l); } catch (e) {}
}

// gallery and review slider
$$('.track').forEach(track => {
  const originals = [...track.children];
  originals.forEach(f => track.append(f.cloneNode(true)));
  const gallery = track.closest('.gallery');
  let pos = 0, push = 0, holdUntil = 0, dragX = null, last = performance.now();
  const release = () => dragX = null;
  let mouse = null;
  addEventListener('pointermove', e => mouse = e.pointerType === 'mouse' ? e : null);
  document.documentElement.addEventListener('pointerleave', () => mouse = null);
  const target = gallery ? 'figure img' : '.review';
  const isHover = () => mouse !== null && !!document.elementFromPoint(mouse.clientX, mouse.clientY)?.closest(target);

  if (gallery) {
    gallery.querySelectorAll('[data-dir]').forEach(b => b.onclick = () => {
      push += b.dataset.dir * (originals[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap));
    });
    track.addEventListener('pointerdown', e => { dragX = e.clientX; push = 0; });
    addEventListener('pointermove', e => {
      if (dragX === null) return;
      if (!e.buttons) return release();
      pos += dragX - e.clientX;
      dragX = e.clientX;
    });
    ['pointerup', 'pointercancel'].forEach(t => addEventListener(t, release));
    addEventListener('blur', release);
    track.addEventListener('dragstart', e => e.preventDefault());
    track.addEventListener('wheel', e => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      pos += e.deltaX;
      holdUntil = performance.now() + 150;
    }, { passive: false });
  }

  function run(now) {
    const speed = gallery ? 25000 : mobile.matches ? 7000 : 40000;
    const dt = root.classList.contains('loading') ? 0 : Math.min(now - last, 50); last = now;
    const width = track.children[originals.length].offsetLeft - track.children[0].offsetLeft;
    const step = push * 0.12;
    push -= step;
    pos += step + (isHover() || now < holdUntil || dragX !== null || Math.abs(push) > 1 ? 0 : dt * innerWidth / speed);
    pos = ((pos % width) + width) % width;
    track.style.transform = `translateX(${-pos}px)`;
    requestAnimationFrame(run);
  }
  requestAnimationFrame(run);
});

// banner section
const places = ['Ponorogo, Indonesia', 'Batu, Indonesia', 'Malang, Indonesia', 'Lumajang, Indonesia', 'Blitar, Indonesia'];
let n = 0;
$$('[data-step]').forEach(b => b.onclick = () => {
  n = (n + +b.dataset.step + 5) % 5;
  $('#count').textContent = `0${n + 1}/05`;
  $('#place').textContent = places[n];
  $('.banner img').style.filter = `hue-rotate(${n * 8}deg)`;
});

// stats counter
const frames = new Map();
const io = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
  cancelAnimationFrame(frames.get(target));
  if (!isIntersecting) { target.textContent = '0'; return; }
  const end = +target.dataset.to, t0 = performance.now();
  const tick = t => {
    const p = Math.max(0, Math.min((t - t0) / 1200, 1));
    target.textContent = Math.round(end * p).toLocaleString(lang === 'id' ? 'id-ID' : 'en-US');
    if (p < 1) frames.set(target, requestAnimationFrame(tick));
  };
  frames.set(target, requestAnimationFrame(tick));
}));
ready.then(() => $$('[data-to]').forEach(el => io.observe(el)));

// subscribe form
$('.cta form').onsubmit = e => {
  e.preventDefault();
  $('#msg').textContent = lang === 'id' ? 'Terima kasih, kamu sudah berlangganan.' : 'Thank you, you are subscribed.';
  e.target.reset();
};

$('.lang').onclick = () => setLang(lang === 'en' ? 'id' : 'en');
try { if (localStorage.getItem('lang') === 'id') setLang('id'); } catch (e) {}

// navbar
const nav = $('nav'), links = $$('.menu a');
function onScroll() {
  nav.classList.toggle('scrolled', scrollY > 20);
  let current = 'home', best = -Infinity;
  links.forEach(a => {
    const s = $(a.getAttribute('href'));
    const top = s.getBoundingClientRect().top;
    if (top < innerHeight * 0.4 && top > best) { best = top; current = s.id; }
  });
  links.forEach(a => a.classList.toggle('on', a.hash === '#' + current));
  $('.drop-btn').classList.toggle('on', current === 'reviews' || current === 'faq');
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// scroll animation
const reveal = new IntersectionObserver(es => es.forEach(e => {
  const el = e.target;
  if (e.isIntersecting && e.intersectionRatio >= 0.12) el.classList.add('in');
  else if (!e.isIntersecting) {
    el.classList.remove('in');
    el.classList.toggle('up', e.boundingClientRect.top < 0);
  }
}), { threshold: [0, 0.12] });
$$('.stats div, .about > div, .gallery, .banner, .solutions header, .cards article, .change img, .change h2, .cta h2, .cta form, .site > *, .reviews header, .row, .break h2, .faq > div > *').forEach((el, i) => {
  el.classList.add('rv');
  el.style.transitionDelay = (i % 3) * 0.1 + 's';
  ready.then(() => reveal.observe(el));
});

// dropdown menu
const drop = $('.drop'), dropBtn = $('.drop-btn');
function setDrop(open) {
  drop.classList.toggle('open', open);
  dropBtn.setAttribute('aria-expanded', open);
}
dropBtn.onclick = () => setDrop(!drop.classList.contains('open'));
document.addEventListener('click', e => { if (!e.target.closest('.drop-btn')) setDrop(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setDrop(false); });

// hero slideshow
const reel = $('.reel'), total = reel.children.length;
reel.append(reel.firstElementChild.cloneNode());
let slide = 0;
reel.children[1].loading = 'eager';
function goTo(i) { reel.style.transform = `translateX(${-100 * i}%)`; }
ready.then(() => setInterval(() => {
  if (document.hidden) return;
  if (slide === total) {
    reel.style.transition = 'none';
    goTo(slide = 0);
    reel.offsetWidth;
    reel.style.transition = '';
  }
  goTo(++slide);
  const next = reel.children[slide + 1];
  if (next) next.loading = 'eager';
}, 4000));
